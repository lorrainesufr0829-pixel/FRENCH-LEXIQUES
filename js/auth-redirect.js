(() => {
  "use strict";
  const STORAGE_KEY = "lexique_auth_return_destination";
  const allowedPages = new Set([
    "index.html", "library.html", "study.html", "reading.html",
    "import.html", "statistics.html", "settings.html", "exam-collections.html",
    "admin.html", "admin-reading.html", "admin-exam-collections.html", "admin-ai-access.html"
  ]);

  function resolve(requested) {
    if (typeof requested !== "string" || !requested.trim()) return "index.html";
    try {
      const appBase = new URL(".", window.location.href);
      const target = new URL(requested, appBase);
      if (target.origin !== appBase.origin) return "index.html";
      if (!target.pathname.startsWith(appBase.pathname)) return "index.html";
      const relativePath = target.pathname.slice(appBase.pathname.length);
      if (!allowedPages.has(relativePath)) return "index.html";
      return relativePath + target.search + target.hash;
    } catch (_) {
      return "index.html";
    }
  }

  function remember(requested) {
    try {
      const destination = resolve(requested);
      if (destination === "index.html" && requested !== "index.html") {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, destination);
      }
    } catch (_) {}
  }

  function consume(requested) {
    let remembered = null;
    try {
      remembered = localStorage.getItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
    return resolve(requested || remembered);
  }

  function clearRemembered() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }

  window.lexiqueAuthRedirect = Object.freeze({ resolve, remember, consume, clearRemembered });
})();
