// Loaded before Framer; localize legacy assets and bridge its DOM to Next.
export const localRuntimeShim = `
(() => {
  const root = document.documentElement;
  const desktop = matchMedia("(min-width: 1200px)");
  const prefersDark = matchMedia("(prefers-color-scheme: dark)");
  const themeButton = "nav button[aria-label='Dark mode']";
  const syncThemeButtons = () => {
    const pressed = String(root.getAttribute("toggle-theme") === "dark");
    document.querySelectorAll(themeButton).forEach((button) => {
      if (button.getAttribute("aria-pressed") !== pressed) button.setAttribute("aria-pressed", pressed);
    });
  };
  let choice;
  try { choice = localStorage.getItem("theme"); } catch {}
  const syncTheme = () => {
    const theme = choice === "dark" || choice === "light" ? choice
      : ((location.pathname === "/" && desktop.matches) || prefersDark.matches ? "dark" : "light");
    if (root.getAttribute("toggle-theme") === theme) return;
    root.setAttribute("toggle-theme", theme);
    document.body?.setAttribute("toggle-theme", theme);
    syncThemeButtons();
    dispatchEvent(new Event("themeChange"));
  };
  const toggleTheme = () => {
    choice = root.getAttribute("toggle-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", choice); } catch {}
    syncTheme();
  };
  // Set the palette before first paint; mounted Framer switches only reflect it.
  syncTheme();
  desktop.addEventListener("change", syncTheme);
  prefersDark.addEventListener("change", syncTheme);
  addEventListener("toggle-theme", toggleTheme);
  document.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("nav button[aria-label='Dark mode']")) {
      toggleTheme();
    }
  }, true);

  const rewrites = [
    ["https://cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js", "/mirror-assets/cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js"],
    ["https://unpkg.com/", "/mirror-assets/unpkg.com/"],
    ["https://framer.com/m/phosphor-icons/ArrowRight.js@0.0.57", "/mirror-assets/framer.com/m/phosphor-icons/ArrowRight.js@0.0.57"],
    ["https://framer.com/m/phosphor-icons/Plus.js@0.0.57", "/mirror-assets/framer.com/m/phosphor-icons/Plus.js@0.0.57"],
    ["https://framerusercontent.com/modules/K3PeUzM4qhL5IiaYcDem/hZzGgUtf1YrXicbBr18G/ArrowRight.js", "/mirror-assets/framerusercontent.com/modules/K3PeUzM4qhL5IiaYcDem/hZzGgUtf1YrXicbBr18G/ArrowRight.js"],
    ["https://framerusercontent.com/modules/UNPG3iwXt5YFeGPtdi5q/lKaDyVE0x2GxE7FzUOn3/Plus.js", "/mirror-assets/framerusercontent.com/modules/UNPG3iwXt5YFeGPtdi5q/lKaDyVE0x2GxE7FzUOn3/Plus.js"],
    ["https://framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-indexes-default-0.framercms", "/mirror-assets/framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-indexes-default-0.framercms"],
    ["https://framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-chunk-default-0.framercms", "/mirror-assets/framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-chunk-default-0.framercms"],
  ];

  const blocked = [
    "https://framer.com/edit",
    "https://framer.com/bootstrap.",
    "https://app.framerstatic.com/",
    "https://api.framer.com/",
  ];

  function localize(value) {
    if (typeof value !== "string") return value;
    for (const [remote, local] of rewrites) {
      if (value.startsWith(remote)) {
        return value.replace(remote, local);
      }
    }
    return value;
  }

  function isBlocked(value) {
    return typeof value === "string" && blocked.some((prefix) => value.startsWith(prefix));
  }

  const mobileMenu = ".mirror-mobile-menu";
  const tableWrapper = "figure.framer-table-wrapper";
  const navVariants = [matchMedia("(min-width: 810px)"), matchMedia("(min-width: 1200px)")];
  const syncVariants = () => {
    document.querySelectorAll(".ssr-variant:has(header), .ssr-variant:has(footer)").forEach((variant) => {
      variant.inert = getComputedStyle(variant).display === "none";
    });
  };
  navVariants.forEach((query) => query.addEventListener("change", syncVariants));

  const clearHomeTop = () => {
    if (location.pathname === "/" && location.hash === "#top") {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
  };
  clearHomeTop();
  addEventListener("hashchange", clearHomeTop);

  const enhanceNavigation = () => {
    const content = document.querySelector("[data-framer-root]");
    if (content) {
      content.id = "page-content";
      content.tabIndex = -1;
      if (content.querySelector("main, [role='main']")) content.removeAttribute("role");
      else content.setAttribute("role", "main");
    }
    document.querySelectorAll("footer a[href]:not([aria-label]):is([data-framer-name='services'], [data-framer-name='ai labs'])").forEach((link) => {
      link.setAttribute("aria-label", link.dataset.framerName === "services" ? "Services" : "AI Labs");
    });
    document.querySelectorAll("nav a[data-framer-name='Logo'][href]").forEach((link) => {
      const url = new URL(link.href);
      if (url.origin === location.origin && url.pathname === "/" && url.hash === "#top") {
        link.href = url.pathname + url.search;
      }
    });
    document.querySelectorAll("nav button[aria-pressed]:not([aria-label])").forEach((btn) => {
      btn.setAttribute("aria-label", "Dark mode");
    });
    document.querySelectorAll(tableWrapper).forEach((table) => { table.tabIndex = 0; });
    syncThemeButtons();
    syncVariants();
  };

  // Every page here is pre-rendered and complete on its own, but Framer's client
  // router resolves /work/:slug from the CMS index, whose records we replaced.
  // A click would transition to its own "Page Not Found" without a page load, so
  // let the browser do the navigation instead. Capture phase runs before Framer's
  // delegated handlers, so stopImmediatePropagation is what actually wins.
  document.addEventListener(
    "click",
    (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      const anchor = target instanceof Element ? target.closest("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin) return;
      if (anchor.classList.contains("mirror-skip-link")) {
        const first = [...document.querySelectorAll("[data-framer-root] h1")]
          .find((heading) => heading.getClientRects().length && !heading.closest('[aria-hidden="true"]'));
        if (!first) return;
        event.preventDefault();
        first.tabIndex = -1;
        first.focus();
        return;
      }
      anchor.closest(mobileMenu)?.removeAttribute("open");
      if (url.pathname === "/" && url.hash === "#top") url.hash = "";
      if (url.pathname === location.pathname && url.search === location.search) {
        if (url.hash) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        clearHomeTop();
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      location.assign(url.href);
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.key !== "Escape") return;
    const menu = document.querySelector(mobileMenu + "[open]");
    if (!menu || !menu.getClientRects().length) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });

  const originalFetch = window.fetch;
  window.fetch = function(input, init) {
    const url = typeof input === "string" ? input : input && input.url;
    if (isBlocked(url)) return Promise.resolve(new Response(null, { status: 204 }));
    if (typeof input === "string") return originalFetch.call(this, localize(input), init);
    if (input instanceof Request) return originalFetch.call(this, new Request(localize(input.url), input), init);
    return originalFetch.call(this, input, init);
  };

  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...rest) {
    if (isBlocked(url)) url = "data:text/plain,";
    return originalOpen.call(this, method, localize(url), ...rest);
  };

  const scriptSrc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, "src");
  Object.defineProperty(HTMLScriptElement.prototype, "src", {
    get() { return scriptSrc.get.call(this); },
    set(value) {
      if (isBlocked(value)) return scriptSrc.set.call(this, "data:text/javascript,export default null");
      return scriptSrc.set.call(this, localize(value));
    },
  });

  const originalSetAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function(name, value) {
    const attr = String(name).toLowerCase();
    if (this instanceof HTMLScriptElement && attr === "src") {
      if (isBlocked(value)) value = "data:text/javascript,export default null";
      else value = localize(value);
    } else if (this instanceof HTMLLinkElement && attr === "href") {
      value = localize(value);
    }
    return originalSetAttribute.call(this, name, value);
  };

  const decorativeVideo = "video.hero-reel-preview, video.creative-ai-labs-video";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const videos = new Map();
  const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!videos.has(entry.target)) continue;
      videos.set(entry.target, entry.intersectionRatio >= 0.1);
      updateVideo(entry.target);
    }
  }, { threshold: 0.1 }) : null;

  // Other players (including detached textures) keep native media behavior.
  function updateVideo(video) {
    if (reducedMotion.matches || document.hidden || !videos.get(video)) {
      if (!video.paused) video.pause();
      if (reducedMotion.matches && video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      return;
    }
    const src = video.dataset.deferredSrc;
    if (src && src !== video.getAttribute("src")) video.setAttribute("src", src);
    if (src && video.paused) video.play().catch(() => {});
  }

  const syncVideos = () => {
    for (const video of videos.keys()) {
      if (video.isConnected) continue;
      video.pause();
      observer?.unobserve(video);
      videos.delete(video);
    }
    document.querySelectorAll(decorativeVideo).forEach((video) => {
      if (videos.has(video)) return;
      // Older mirror builds still mount the URL as src. Keep their poster usable.
      if (video.hasAttribute("src")) {
        video.dataset.deferredSrc ||= video.getAttribute("src");
        video.removeAttribute("src");
        video.load();
      }
      videos.set(video, false);
      observer?.observe(video);
    });
  };
  const updateVideos = () => videos.forEach((_, video) => updateVideo(video));
  reducedMotion.addEventListener("change", updateVideos);
  document.addEventListener("visibilitychange", updateVideos);

  const parts = "[data-framer-root], main, [role='main'], header, footer, " + tableWrapper + ", " + decorativeVideo;
  const changedPart = (node) =>
    node instanceof Element && (node.matches(parts) || node.querySelector(parts));
  let frame = 0;
  const sync = () => {
    frame = 0;
    enhanceNavigation();
    syncVideos();
  };
  new MutationObserver((records) => {
    if (frame) return;
    const relevant = records.some((record) => record.type === "attributes"
      ? record.target.matches("nav a[data-framer-name='Logo'], footer a[data-framer-name]")
      : [...record.addedNodes, ...record.removedNodes].some(changedPart));
    if (relevant) frame = requestAnimationFrame(sync);
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributeFilter: ["href", "data-framer-name"],
  });
  document.addEventListener("DOMContentLoaded", sync, { once: true });
})();
`;
