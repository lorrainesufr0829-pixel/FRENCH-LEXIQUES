/* LEXIQUE mobile app shell — shared navigation for Android and HarmonyOS browsers. */
(() => {
  "use strict";
  const init = () => {
    if (document.querySelector(".lx-mobile-bottom-nav")) return;
    document.body.classList.add("lx-mobile-app");

    const links = [
      { href: "index.html", label: "首页", key: "index", icon: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>' },
      { href: "library.html", label: "词库", key: "library", icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>' },
      { href: "study.html", label: "学习", key: "study", icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h7"/>' },
      { href: "statistics.html", label: "统计", key: "statistics", icon: '<path d="M4 19V5M4 19h17"/><rect x="7" y="11" width="3" height="5" rx=".5"/><rect x="13" y="7" width="3" height="9" rx=".5"/><rect x="19" y="3" width="2" height="13" rx=".5"/>' },
      { href: "settings.html", label: "我的", key: "settings", icon: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>' }
    ];
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const active = file === "index.html" || file === "" ? "index" :
      file.startsWith("library") ? "library" :
      file.startsWith("study") ? "study" :
      file.startsWith("statistics") ? "statistics" :
      file.startsWith("settings") || file.startsWith("import") ? "settings" :\n      file.startsWith("reading") ? "index" : "";

    const nav = document.createElement("nav");
    nav.className = "lx-mobile-bottom-nav";
    nav.setAttribute("aria-label", "主导航");
    nav.innerHTML = links.map(item => {
      const current = item.key === active ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + current + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + item.icon + '</svg>' +
        '<span>' + item.label + '</span></a>';
    }).join("");
    document.body.appendChild(nav);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
