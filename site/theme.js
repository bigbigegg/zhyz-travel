// The map batches its materials once. Persist the choice before building the
// next map, so a settings change never rebuilds the scene during a match.
(() => {
  "use strict";
  const key = "zhyz.theme.v1", bytes = 3219836;
  const path = "/local-assets/dusk-a6a4b6e67b1b8bef.pack";
  const url = window.__DEPLOY_CONFIG__?.ossUrls?.[path];
  let dusk = false, started = false, active = false, failed = false;
  try { dusk = localStorage.getItem(key) === "dusk"; } catch {}
  const controls = [];
  function paint() {
    for (const node of controls) {
      const hint = node.querySelector("small");
      for (const b of node.querySelectorAll("[data-theme]")) {
        b.setAttribute("aria-pressed", String((b.dataset.theme === "dusk") === dusk));
      }
      const pending = started && dusk !== active;
      node.querySelector("[data-apply]").hidden = !pending;
      hint.textContent = failed && dusk ? "材质包不可用，已回退到原版校园" :
        pending ? "已保存，下次进入生效。重新加载会离开当前房间。" :
        dusk ? "增强光影与材质 · 额外 3.2 MB · 推荐独显" : "经典色彩 · 运行更流畅";
    }
  }
  function mount(parent) {
    const node = document.createElement("div");
    node.className = "campusTheme";
    node.innerHTML = '<div role="group" aria-label="画面主题"><b>画面主题</b>' +
      '<button type="button" data-theme="classic">原版校园</button>' +
      '<button type="button" data-theme="dusk">末日主题</button></div>' +
      '<small role="status"></small><button type="button" data-apply hidden>退出并重新加载</button>';
    node.querySelector("[data-apply]").onclick = () => location.reload();
    for (const b of node.querySelectorAll("[data-theme]")) b.onclick = () => {
      const next = b.dataset.theme === "dusk";
      if (next && !url) {
        node.querySelector("small").textContent = "此服务器尚未配置末日材质包";
        return;
      }
      try { localStorage.setItem(key, b.dataset.theme); } catch {
        if (started) {
          node.querySelector("small").textContent = "浏览器未允许保存设置，请在选择模式时切换";
          return;
        }
      }
      dusk = next;
      paint();
      window.dispatchEvent(new Event("campus-theme"));
    };
    parent.prepend(node);
    controls.push(node);
    paint();
  }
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
      active = true;
    } catch {
      failed = true;
      window.__campusLoad?.skip("theme");
      const label = document.getElementById("loadSize");
      if (label) label.textContent = "末日主题加载失败，已切回原版校园";
    } finally {
      clearTimeout(timer);
      paint();
    }
  }
  window.__campusTheme = {mount, get bytes(){return dusk ? bytes : 0;}, ready:window.__campusEntry.then(prepare)};
  mount(document.getElementById("modeTheme"));
  mount(document.getElementById("roomTheme"));
})();
