// Shared by the lightweight deployment screen and the in-game settings.
(() => {
  "use strict";
  const skins = [
    ["柠檬黄", "#ffcf26"], ["蜜橘", "#ff813b"], ["樱花粉", "#ff7da8"],
    ["香芋紫", "#ac8bff"], ["晴空蓝", "#54baff"], ["薄荷青", "#28d7b0"],
    ["青苹果", "#9bdd43"], ["奶白", "#fff4db"]
  ];
  const kits = [
    ["", "原皮"], ["polo", "蓝精灵"], ["track", "红蓝校服"],
    ["zh2z", "珠海二中校服"], ["zhongshan", "中山装"],
    ["coast", "逸仙潮汐"], ["arch", "红楼印记"], ["lake", "启真夜航"],
    ["palm", "棕榈校队"], ["loop", "环岛速递"]
  ];
  const signature = {zhyz:"polo",zh2z:"zh2z",sysu:"coast",east:"arch",zju:"lake",scut:"palm",gzhu:"loop"};
  const key = "zhyz.look.v2";
  let live, confirmed;

  function normalize({color, uniform}, fallback = 0) {
    // The original palette encoded the two yellow uniform presets as 8 and 9.
    if (color === 8 || color === 9) return {color: 0, uniform: color === 8 ? "polo" : "track"};
    return {
      color: Number.isInteger(color) && skins[color] ? color : fallback,
      uniform: kits.some(([id]) => id === uniform) ? uniform : ""
    };
  }

  function shuffle({color, uniform}) {
    const count = skins.length * kits.length;
    const index = kits.findIndex(([id]) => id === uniform) * skins.length + color;
    const next = (index + 1 + Math.floor(Math.random() * (count - 1))) % count;
    return {color: next % skins.length, uniform: kits[Math.floor(next / skins.length)][0]};
  }

  function profile() {
    let data;
    try { data = JSON.parse(localStorage.getItem(key)); } catch {}
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};
    return {...data, ...(live?.value() || confirmed)};
  }

  function remember(campus, uniform) {
    if (!signature[campus]) return;
    try { localStorage.setItem("zhyz.cast."+campus,uniform); } catch {}
  }

  function deploymentLook(campus) {
    const initial=normalize(profile());
    let stored;
    try { stored=localStorage.getItem("zhyz.cast."+campus); } catch {}
    // An empty string means the player deliberately chose the original skin.
    initial.uniform=kits.some(([id])=>id===stored) ? stored : signature[campus] ?? initial.uniform;
    return initial;
  }

  function apply(look) {
    confirmed = normalize(look);
    if (live) return live.select(confirmed);
    try { localStorage.setItem(key, JSON.stringify(profile())); } catch {}
  }

  function picker(host, initial, change, campus) {
    const featured = signature[campus];
    const choices = featured ? [...kits].sort(([a],[b]) => (b===featured)-(a===featured)) : kits;
    host.innerHTML = `
      <div class="lookHead"><b>肤色</b><button type="button" data-shuffle>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3m4-6c1-2 2-3 4-3h3m-3-3 3 3-3 3"/></svg>随机搭配</button></div>
      <div class="lookSwatches" role="group" aria-label="肤色">
        ${skins.map(([name, hex], i) => `<button type="button" data-color="${i}"><i style="background:${hex}"></i>${name}</button>`).join("")}
      </div>
      <b>服装${featured ? "　·　" + window.__DEPLOY_CONFIG__.campuses[campus].name + " 推荐" : ""}</b>
      <div class="lookKits" role="group" aria-label="服装">
        ${choices.map(([id, name]) => `<button type="button" data-kit="${id}"${id===featured ? ' data-featured' : ''}><i></i><span>${name}</span></button>`).join("")}
      </div>`;
    const rescue=window.__campusRoomId===20;
    if(rescue){
      host.querySelector(".lookKits").remove();
      host.querySelector(".lookSwatches + b").textContent="出勤装备 · 消防服和呼吸器";
      host.querySelector("[data-shuffle]").textContent="随机肤色";
    }
    const colors = host.querySelectorAll("[data-color]");
    const outfits = host.querySelectorAll("[data-kit]");
    for(const button of outfits){
      const kit = window.__campusTailor.collection[button.dataset.kit];
      if(!kit)continue;
      button.dataset.field = "";
      for(const part of ["body","sleeve","trim"])button.style.setProperty("--"+part,kit[part]);
    }
    let selected;
    function select(look, notify = true) {
      const next = normalize(look);
      if (selected?.color === next.color && selected.uniform === next.uniform) return;
      selected = next;
      host.style.setProperty("--skin", skins[next.color][1]);
      colors.forEach((el, i) => el.setAttribute("aria-pressed", String(i === next.color)));
      outfits.forEach(el => el.setAttribute("aria-pressed", String(el.dataset.kit === next.uniform)));
      if (notify) change(next);
    }
    colors.forEach((el, color) => el.onclick = () => select({...selected, color}));
    outfits.forEach(el => el.onclick = () => select({...selected, uniform: el.dataset.kit}));
    host.querySelector("[data-shuffle]").onclick = () => select(rescue ? {...selected,color:(selected.color+1+Math.floor(Math.random()*(skins.length-1)))%skins.length} : shuffle(selected));
    select(initial, false);
    return {value: () => selected, select};
  }

  window.__campusAppearance = {
    skins, kits, signature, deploymentLook, remember, normalize, shuffle, profile, apply, picker,
    mountLive(host, initial, change) {
      live = picker(host, initial, look => {
        if (window.__defense?.active) remember(document.body.dataset.campus, look.uniform);
        change(look);
      });
    }
  };
})();
