// LEXIQUE AI Studio: isolated Qwen API proxy.
// Secrets required: QIANWEN_API_KEY, LEXIQUE_AI_ACCESS_TOKEN.
// This function does not access the production vocabulary database or Storage.
const allowedOrigins = new Set([
  "https://lorrainesufr0829-pixel.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);
function cors(origin: string | null) {
  const allowed = origin && allowedOrigins.has(origin) ? origin : "https://lorrainesufr0829-pixel.github.io";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-studio-access-token, x-studio-action",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin"
  };
}
function json(body: unknown, status = 200, origin: string | null = null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  const expectedAccess = Deno.env.get("LEXIQUE_AI_ACCESS_TOKEN");
  const apiKey = Deno.env.get("QIANWEN_API_KEY");
  if (!expectedAccess || !apiKey) return json({ error: "Server secrets are not configured." }, 503, origin);

  const suppliedAccess = req.headers.get("x-studio-access-token") || "";
  if (suppliedAccess.length !== expectedAccess.length ||
      !crypto.subtle.timingSafeEqual) {
    // Constant-time comparison below avoids returning any secret information.
    if (suppliedAccess !== expectedAccess) return json({ error: "Unauthorized." }, 401, origin);
  } else {
    const a = new TextEncoder().encode(suppliedAccess);
    const b = new TextEncoder().encode(expectedAccess);
    const digestA = await crypto.subtle.digest("SHA-256", a);
    const digestB = await crypto.subtle.digest("SHA-256", b);
    const da = new Uint8Array(digestA), db = new Uint8Array(digestB);
    let diff = 0;
    for (let i = 0; i < da.length; i++) diff |= da[i] ^ db[i];
    if (diff !== 0) return json({ error: "Unauthorized." }, 401, origin);
  }

  const action = req.headers.get("x-studio-action") || "chat";
  if (action === "tags") return json({ models: [{ name: "qwen4-max" }] }, 200, origin);
  if (action !== "chat") return json({ error: "Unsupported action." }, 400, origin);

  try {
    const payload = await req.json();
    const messages = Array.isArray(payload?.messages) ? payload.messages : null;
    if (!messages || messages.length < 1 || messages.length > 20) {
      return json({ error: "A conversation with 1–20 messages is required." }, 400, origin);
    }
    const safeMessages = messages.map((m: any) => ({
      role: ["system", "user", "assistant"].includes(m?.role) ? m.role : "user",
      content: String(m?.content ?? "").slice(0, 18000)
    }));
    const upstreamBody: Record<string, unknown> = {
      model: "qwen4-max",
      messages: safeMessages,
      stream: false,
      temperature: Number.isFinite(payload?.options?.temperature) ? payload.options.temperature : 0.2,
      max_tokens: 1400
    };
    if (payload?.format === "json") upstreamBody.response_format = { type: "json_object" };

    const upstream = await fetch("https://maas.qianwenaiapi.com/compatible-mode/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(upstreamBody)
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = typeof result?.error?.message === "string"
        ? result.error.message.slice(0, 500)
        : "Qianwen API request failed.";
      return json({ error: message, provider_status: upstream.status }, upstream.status, origin);
    }
    const choice = result?.choices?.[0]?.message;
    const content = typeof choice?.content === "string" ? choice.content : "";
    if (!content) return json({ error: "The model returned an empty response." }, 502, origin);
    return json({
      model: "qwen4-max",
      message: { role: "assistant", content },
      done: true,
      prompt_eval_count: result?.usage?.prompt_tokens ?? 0,
      eval_count: result?.usage?.completion_tokens ?? 0
    }, 200, origin);
  } catch (_error) {
    return json({ error: "Invalid request or upstream connection failure." }, 500, origin);
  }
});
