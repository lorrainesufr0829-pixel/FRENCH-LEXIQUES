const required = ["LEXIQUE_SUPABASE_URL","LEXIQUE_SUPABASE_SERVICE_ROLE_KEY"];
for (const key of required) if (!process.env[key]) throw new Error(`Missing GitHub Actions secret: ${key}`);
const ownerRepo = process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;
const before = process.env.GITHUB_EVENT_BEFORE;
const after = process.env.GITHUB_EVENT_AFTER || sha;
const headers = { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
const api = async (url) => { const r=await fetch(url,{headers}); if(!r.ok) throw new Error(`GitHub API ${r.status}: ${await r.text()}`); return r.json(); };
const commit = await api(`https://api.github.com/repos/${ownerRepo}/commits/${sha}`);
let files = commit.files || [];
if (!files.length && before && !/^0+$/.test(before)) {
  const compare = await api(`https://api.github.com/repos/${ownerRepo}/compare/${before}...${after}`);
  files = compare.files || [];
}
const paths = files.map(f=>f.filename).filter(p=>!p.startsWith("docs/") && !p.endsWith(".md"));
if (!paths.length) { console.log("No website source changes; no release-note draft created."); process.exit(0); }
const message = (commit.commit?.message || "Website update").split("\n")[0].slice(0,180);
const lower = (message+" "+paths.join(" ")).toLowerCase();
// Keep generated values aligned with the release_notes database constraint.
const changeType = /fix|bug|修复|错误/.test(lower) ? "fixed"
  : /feat|add|新增|功能/.test(lower) ? "added"
  : /content|词汇|reading|内容|style|ui|design|css|视觉|界面/.test(lower) ? "improved"
  : /security|安全|auth|权限/.test(lower) ? "security" : "maintenance";
const groups = [...new Set(paths.map(p=>p.split("/")[0]==="." ? "项目配置" : p.split("/")[0]))];
const summary = "本次提交涉及网站代码变更，具体影响请管理员核对后发布。";
const details = paths.slice(0,40).map(p=>({file:p,change:(files.find(f=>f.filename===p)?.status || "modified")}));
const url = `https://github.com/${ownerRepo}/commit/${sha}`;
const payload = {
  commit_sha:sha, commit_url:url, commit_message:message,
  version:"待定", title:message, summary,
  details, change_type:changeType, status:"pending",
  author_login:process.env.GITHUB_ACTOR
};
const endpoint = process.env.LEXIQUE_SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/release_notes";
const response = await fetch(endpoint,{method:"POST",headers:{
  apikey:process.env.LEXIQUE_SUPABASE_SERVICE_ROLE_KEY,
  Authorization:`Bearer ${process.env.LEXIQUE_SUPABASE_SERVICE_ROLE_KEY}`,
  "Content-Type":"application/json",Prefer:"resolution=ignore-duplicates,return=minimal"
},body:JSON.stringify(payload)});
if (!response.ok) throw new Error(`Supabase insert failed ${response.status}: ${await response.text()}`);
console.log(`Created/confirmed pending release-note draft for ${sha}; files: ${paths.length}`);
