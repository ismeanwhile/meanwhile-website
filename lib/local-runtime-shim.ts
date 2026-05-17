/**
 * Runtime shim untuk mirror Framer.
 * Rewrite fetch/XHR/script src dari remote Framer ke local mirror assets.
 * Inject sekali di layout root, tidak perlu duplicate di mirror loader.
 */
export const localRuntimeShim = `
(() => {
  const rewrites = [
    ["https://cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js", "/mirror-assets/cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js"],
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

  const originalFetch = window.fetch;
  window.fetch = function(input, init) {
    const url = typeof input === "string" ? input : input && input.url;
    if (isBlocked(url)) return Promise.resolve(new Response("", { status: 204 }));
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
    if (this instanceof HTMLScriptElement && String(name).toLowerCase() === "src") {
      if (isBlocked(value)) value = "data:text/javascript,export default null";
      else value = localize(value);
    }
    return originalSetAttribute.call(this, name, value);
  };
})();
`;
