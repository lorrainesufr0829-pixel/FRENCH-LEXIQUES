/* LEXIQUE mobile app shell — Android and HarmonyOS PWA support. */
(() => {
  "use strict";

  let deferredInstallPrompt = null;

  const registerServiceWorker = () => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    const register = () => {
      navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
        .catch(error => console.warn("[LEXIQUE] PWA offline shell registration failed:", error));
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  };

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.navigator.standalone === true;

  const showInstallHelp = banner => {
    const message = banner.querySelector(".lx-pwa-install-message");
    if (!message) return;
    message.textContent = "在浏览器菜单中选择“添加到主屏幕”或“安装应用”，即可从桌面独立启动 LEXIQUE。";
    message.classList.add("is-visible");
  };

  const setupInstallPrompt = () => {
    if (isStandalone() || document.querySelector(".lx-pwa-install-banner")) return;

    const banner = document.createElement("section");
    banner.className = "lx-pwa-install-banner";
    banner.setAttribute("aria-label", "安装 LEXIQUE");
    banner.innerHTML =
      '<div class="lx-pwa-install-copy">' +
        '<strong>把 LEXIQUE 安装到桌面</strong>' +
        '<span class="lx-pwa-install-message">像 APP 一样独立启动，学习入口更方便。</span>' +
      '</div>' +
      '<button class="lx-pwa-install-action" type="button">安装</button>' +
      '<button class="lx-pwa-install-dismiss" type="button" aria-label="关闭安装提示">×</button>';

    const action = banner.querySelector(".lx-pwa-install-action");
    const dismiss = banner.querySelector(".lx-pwa-install-dismiss");

    action.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        showInstallHelp(banner);
        return;
      }
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } finally {
        deferredInstallPrompt = null;
        action.textContent = "安装指南";
      }
    });

    dismiss.addEventListener("click", () => banner.remove());
    document.body.appendChild(banner);

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      action.textContent = "安装";
      banner.classList.add("is-installable");
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      banner.remove();
    });
  };

  const init = () => {
    if (!document.querySelector(".lx-mobile-bottom-nav")) {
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
        file.startsWith("settings") || file.startsWith("import") ? "settings" :
        file.startsWith("reading") ? "index" : "";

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
    }

    if (window.matchMedia("(max-width: 768px)").matches) setupInstallPrompt();
    registerServiceWorker();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();