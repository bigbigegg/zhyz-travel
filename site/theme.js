// Theme is immutable for a room. Only the reservation response selects a pack.
(() => {
  "use strict";
  const bytes = 3219836;
  let dusk = false, started = false;
  const path = "/local-assets/dusk-a6a4b6e67b1b8bef.pack";
  const url = window.__DEPLOY_CONFIG__?.assetUrls?.[path];
  async function prepare() {
    started = true;
    if (!dusk) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      if (!url || !url.startsWith("https://")) throw Error("Missing theme");
      const response = await fetch(url, {cache:"force-cache", signal:controller.signal});
      if (!response.ok) throw Error("Theme unavailable");
      const data = await (window.__campusLoad?.read(response, "theme") ?? response.arrayBuffer());
      if (data.byteLength !== bytes) throw Error("Incomplete theme");
      await window.__campusLookDevLoadPbrPacks(data);
    } catch {
      window.__campusLoad?.skip("theme");
      const label = document.getElementById("loadSize");
      if (label) label.textContent = "末日主题加载失败，已切回原版校园";
    } finally {
      clearTimeout(timer);
    }
  }
  window.__campusTheme = {
    select(useDusk) {
      if (!started) dusk = useDusk;
      return dusk === useDusk;
    },
    packSize:bytes,
    get bytes(){return dusk ? bytes : 0;},
    ready:window.__campusEntry.then(prepare)
  };
})();
