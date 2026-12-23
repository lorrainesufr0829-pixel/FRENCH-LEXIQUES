/* LEXIQUE mobile app shell — Android and HarmonyOS PWA support. */
(() => {
  "use strict";
  let deferredInstallPrompt = null;
  let installBanner = null;
  let appInstalled = false;
  const INSTALL_DISMISSED_KEY = "lexique:pwa-install-dismissed:v1";

  const isInstallDismissed = () => {
    try { return window.localStorage.getItem(INSTALL_DISMISSED_KEY) === "1"; }
    catch (error) { return false; }
  };

  const rememberInstallDismissal = () => {
    try { window.localStorage.setItem(INSTALL_DISMISSED_KEY, "1"); }
    catch (error) { console.warn("[LEXIQUE] Could not persist install prompt dismissal:", error); }
  };

  const registerServiceWorker = () => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    const register = () => navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
      .catch(error => console.warn("[LEXIQUE] PWA offline shell registration failed:", error));
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  };

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.navigator.standalone === true;

  const getInstallHelp = () => {
    const ua = navigator.userAgent || "";
    if (/HarmonyOS|OpenHarmony|HuaweiBrowser|HMSCore/i.test(ua)) {
      return "鸿蒙浏览器安装步骤：\n1. 点击浏览器菜单。\n2. 查找“添加到桌面”“添加到主屏幕”或“安装应用”。\n3. 按提示确认，完成后从手机桌面打开 LEXIQUE。";
    }
    if (/Android/i.test(ua)) {
      return "Android 安装步骤：\n1. 点击浏览器右上角“⋮”菜单。\n2. 选择“安装应用”或“添加到主屏幕”。\n3. 按提示确认，完成后从手机桌面打开 LEXIQUE。";
    }
    return "安装步骤：打开浏览器菜单，选择“安装应用”或“添加到主屏幕”，再按提示完成操作。";
  };

  const showInstallHelp = () => {
    if (!installBanner) return;
    const message = installBanner.querySelector(".lx-pwa-install-message");
    const action = installBanner.querySelector(".lx-pwa-install-action");
    if (!message || !action) return;
    message.textContent = getInstallHelp();
    message.classList.add("is-visible");
    installBanner.classList.add("is-expanded");
    action.textContent = "收起指南";
    action.setAttribute("aria-expanded", "true");
    updateNativeInstallButton();
  };

  const hideInstallHelp = () => {
    if (!installBanner) return;
    const message = installBanner.querySelector(".lx-pwa-install-message");
    const action = installBanner.querySelector(".lx-pwa-install-action");
    if (!message || !action) return;
    message.textContent = "像 APP 一样独立启动，学习入口更方便。";
    message.classList.remove("is-visible");
    installBanner.classList.remove("is-expanded");
    action.textContent = "安装指南";
    action.setAttribute("aria-expanded", "false");
    updateNativeInstallButton();
  };

  const updateNativeInstallButton = () => {
    if (!installBanner) return;
    const nativeAction = installBanner.querySelector(".lx-pwa-native-install-action");
    if (nativeAction) nativeAction.hidden = !deferredInstallPrompt;
  };

  const updateInstallButton = () => {
    if (!installBanner) return;
    const action = installBanner.querySelector(".lx-pwa-install-action");
    if (action && !installBanner.classList.contains("is-expanded")) action.textContent = "安装指南";
    updateNativeInstallButton();
  };

  const setupInstallPrompt = ({ force = false } = {}) => {
    if (isStandalone() || appInstalled || (!force && isInstallDismissed()) || document.querySelector(".lx-pwa-install-banner")) return;
    const banner = document.createElement("section");
    banner.className = "lx-pwa-install-banner";
    banner.setAttribute("aria-label", "安装 LEXIQUE");
    banner.innerHTML =
      '<div class="lx-pwa-install-copy"><strong>把 LEXIQUE 安装到桌面</strong>' +
      '<span class="lx-pwa-install-message" aria-live="polite">像 APP 一样独立启动，学习入口更方便。</span>' +
      '<button class="lx-pwa-native-install-action" type="button" hidden>尝试系统安装</button></div>' +
      '<button class="lx-pwa-install-action" type="button" aria-expanded="false">安装指南</button>' +
      '<button class="lx-pwa-install-dismiss" type="button" aria-label="关闭安装提示">×</button>';

    installBanner = banner;
    const action = banner.querySelector(".lx-pwa-install-action");
    const nativeAction = banner.querySelector(".lx-pwa-native-install-action");
    const dismiss = banner.querySelector(".lx-pwa-install-dismiss");

    const attemptSystemInstall = async () => {
      if (!deferredInstallPrompt || !nativeAction) return;
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      nativeAction.disabled = true;
      nativeAction.textContent = "正在打开系统安装…";
      const message = banner.querySelector(".lx-pwa-install-message");
      try {
        // prompt() must be called synchronously from the user's click gesture.
        const promptResult = promptEvent.prompt();
        if (promptResult && typeof promptResult.then === "function") await promptResult;
        const choice = await promptEvent.userChoice;
        message.textContent = choice && choice.outcome === "accepted"
          ? "已接受系统安装请求，请按浏览器提示完成安装。下方仍保留手动安装步骤。"
          : getInstallHelp();
      } catch (error) {
        console.warn("[LEXIQUE] PWA install prompt failed:", error);
        message.textContent = getInstallHelp();
      } finally {
        message.classList.add("is-visible");
        nativeAction.disabled = false;
        updateNativeInstallButton();
        updateInstallButton();
      }
    };

    action.addEventListener("click", () => {
      if (banner.classList.contains("is-expanded")) hideInstallHelp();
      else showInstallHelp();
    });
    nativeAction.addEventListener("click", attemptSystemInstall);

    dismiss.addEventListener("click", () => {
      rememberInstallDismissal();
      banner.remove();
      if (installBanner === banner) installBanner = null;
    });
    document.body.appendChild(banner);
    updateInstallButton();
  };

  // Listen before DOM initialization so a browser event cannot be missed.
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installBanner) {
      installBanner.classList.add("is-installable");
      updateInstallButton();
    }
  });

  window.addEventListener("appinstalled", () => {
    appInstalled = true;
    deferredInstallPrompt = null;
    if (installBanner) installBanner.remove();
    installBanner = null;
  });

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
        return '<a href="' + item.href + '"' + current + '><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          item.icon + '</svg><span>' + item.label + '</span></a>';
      }).join("");
      document.body.appendChild(nav);
    }
    if (window.matchMedia("(max-width: 768px)").matches) {
      setupInstallPrompt();
      document.querySelectorAll("[data-lx-open-install-guide]").forEach(trigger => {
        trigger.addEventListener("click", event => {
          event.preventDefault();
          setupInstallPrompt({ force: true });
          showInstallHelp();
        });
      });
    }
    registerServiceWorker();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
