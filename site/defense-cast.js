(() => {
  "use strict";
  const {skins, kits, picker, apply, deploymentLook, remember} = window.__campusAppearance;
  let preview, previewCampus;

  const styles = `
    .dfCast {display:grid;grid-template-columns:29% 1fr;gap:20px;min-width:0;height:clamp(316px,50vh,400px);
      color:#e7f2fa;font:600 14px/1.4 "PingFang SC","Microsoft YaHei UI",sans-serif}
    .dfCast * {box-sizing:border-box}
    .dfCastModel,.dfCastGrid button {position:relative;overflow:hidden;border:1px solid #a2cfed35;
      border-radius:9px;color:#d3e2ef;background:linear-gradient(145deg,#1b3045,#0d1b29);min-width:0;min-height:0}
    .dfCastModel {display:grid;grid-template-rows:minmax(0,1fr) auto;isolation:isolate;align-items:center;
      background:linear-gradient(#72a6c109 1px,transparent 1px) center / 18px 18px,
      linear-gradient(90deg,#72a6c109 1px,transparent 1px) center / 18px 18px,#0e1d2b}
    .dfCastModel::before,.dfCastGrid [data-kit]::before {content:"";position:absolute;inset:0;pointer-events:none;
      background:radial-gradient(ellipse 66% 62% at 50% 48%,var(--skin),transparent);opacity:.18}
    .dfCastModel::before {opacity:.3}
    .dfCastModel svg,.dfCastGrid [data-kit] svg {display:block;position:relative;width:100%;height:100%;min-height:0;min-width:0;pointer-events:none}
    .dfCastModel svg {padding:6px 0 0}
    .dfCastModel strong {text-align:center;color:#eefaff;font-size:15px;padding:0 2px 13px}
    .dfCastGrid {display:grid;grid-template-rows:auto 1fr auto 2.4fr;gap:8px;min-width:0;min-height:0}
    .dfCastGrid .lookHead {display:flex;align-items:center;justify-content:space-between}
    .dfCastGrid .lookSwatches,.dfCastGrid .lookKits {display:grid;gap:8px;grid-template-columns:repeat(4,minmax(0,1fr));min-height:0}
    .dfCastGrid .lookKits {grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}
    .dfCastGrid button {display:flex;align-items:center;justify-content:center;gap:8px;font:inherit;cursor:pointer;white-space:nowrap;padding:0}
    .dfCastGrid button[data-shuffle] {color:#95ffed;font-size:13px;border-color:#77fae763;background:#17524f66;padding:5px 12px}
    .dfCastGrid [data-color] i {width:18px;height:18px;border-radius:50%;box-shadow:inset 0 1px 3px #fff8,inset 0 -2px 4px #18263d50}
    .dfCastGrid button[data-kit] {display:grid;grid-template-rows:minmax(0,1fr) auto;grid-template-columns:1fr;gap:0;padding-top:4px}
    .dfCastGrid [data-kit] span {position:relative;background:#091620a8;border-top:1px solid #aac7e122;padding:4px 0;font-size:clamp(10px,1.64vw,14px)}
    .dfCastGrid [data-featured]::before{content:"推荐";inset:0 auto auto 0;z-index:1;opacity:1;font-size:10px;background:#ffcc78;color:#301a0c;padding:2px 5px;border-radius:0 0 5px 0}
    .dfCastGrid button:hover {border-color:#a2dfea;color:white}
    .dfCastGrid button:focus-visible {outline:2px solid white;outline-offset:2px}
    .dfCastGrid button[aria-pressed=true] {border-color:#77fae7;color:#95ffed;
      box-shadow:inset 0 0 0 1px #77fae7,inset 0 0 24px #3ae8ca29;background:#143544}
    .dfCastGrid [aria-pressed=true] span {background:#17524f;border-color:#82f8e45e}
    .dfCastGrid [data-kit][aria-pressed=true]::after {content:"✓";position:absolute;top:0;right:0;
      width:19px;height:19px;background:#77fae7;color:#04252c;font:900 14px/18px system-ui;border-bottom-left-radius:7px}
    @media(max-width:740px),(max-height:580px){
      .dfCast,.dfCastGrid,.dfCastGrid .lookSwatches,.dfCastGrid .lookKits,.dfCastGrid button {gap:5px;font-size:12px}
      .dfCastGrid [data-kit] span {padding:2px 0}
      .dfCastModel strong {font-size:12px;padding-bottom:5px}
      .dfCastGrid [data-color] i {width:13px;height:13px}
    }
    @media(max-width:630px){
      .dfCast {grid-template-columns:1fr}
      .dfCastModel {display:none}
    }`;

  // These SVG details share the same torso and arm rig as the other outfits.
  function tunic(mirror) {
    const button = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#aebacc" stroke="#162637" stroke-width=".8"/>
      <circle cx="${x-.4}" cy="${y-.55}" r="${r*.43}" fill="#e7edf3"/>`;
    return `<path d="M65 48Q90 54 115 48L117 58Q90 64 63 58Z" fill="#26394b" stroke="#91a2b3" stroke-width=".9"/>
      <path d="M90 52V60M86 60V133" stroke="#172c3c" stroke-width="1.7"/>
      <path d="M87.5 60V132M50 128Q90 134 130 128" stroke="#61778e" fill="none"/>
      ${[64,79,94,109,124].map(y=>button(90,y,2.05)).join("")}
      ${mirror(()=>`<g fill="#344b61" stroke="#172c3e">
        <path d="M10 70H31V87L24 91H17L10 87Z"/><path d="M12 102H37V122Q35 126 32 126H16Q12 125 12 122Z"/>
        <path d="M9 69H32V75L20 78L9 75ZM11 101H38V107L24 111L11 107Z" fill="#516b80"/>
        <path d="M19 79V89M22 79V89" stroke="#263b51"/>
        <path d="M10 70H31M12 102H37" stroke="#8499a9"/>
        ${button(20,74,1.5)}${button(24,106,1.6)}
      </g>`)}`;
  }

  function secondSchool() {
    const crest=window.__campusTailor.crest;
    return `<path d="M88 55V80H92V55M50 128Q90 134 130 128" fill="none" stroke="#c7d2dc"/>
      <path d="M65 49Q90 55 115 49L121 60L103 68L90 55L77 68L59 60Z" fill="#fafbfc" stroke="#bac4d0"/>
      <path d="M61 58L77 65L87 55M119 58L103 65L93 55M62 55L77 62L85 54M118 55L103 62L95 54" stroke="#171d30" stroke-width="1.3" fill="none"/>
      <g fill="#fff" stroke="#a5afbd" stroke-width=".55"><circle cx="90" cy="63" r="1.3"/><circle cx="90" cy="74" r="1.3"/></g>
      <g transform="translate(103 72) scale(.245)">
        <path d="${crest.disc}" fill="${crest.blue}"/><path d="${crest.arrow}" fill="${crest.gold}"/>
        <text x="22" y="63" text-anchor="middle" font-size="18" font-weight="800" fill="${crest.blue}">${crest.name}</text>
      </g>`;
  }

  function fieldJacket(kit,id,jacket) {
    const {pants,body,trim,sleeve,panels,mark,collar}=kit;
    const sailor=collar==="sailor";
    return `<clipPath id="${id}Cut"><path d="${jacket}"/></clipPath>
      <g clip-path="url(#${id}Cut)">
        <path d="${jacket}" fill="${body}"/>
        ${panels.map(([part,path])=>`<path d="${path}" fill="${kit[part]}"/>`).join("")}
        <path d="M90 55V${sailor?78:132}" stroke="${pants}" stroke-width="3"/>
        <path d="M90 55V${sailor?78:132}" stroke="#ffffff78" stroke-width=".7"/>
        ${collar==="varsity"?[68,82,96,110,124].map(y=>`<circle cx="90" cy="${y}" r="1.65" fill="${trim}"/>`).join(""):""}
        <path d="M45 126Q90 132 135 126" stroke="${pants}" stroke-width="8" fill="none"/>
        <path d="M45 125Q90 131 135 125" stroke="${trim}" stroke-width="2" fill="none"/>
        <g transform="translate(108 81) scale(.55)"><circle r="15" stroke="${trim}" fill="${pants}"/><path d="${mark}" fill="${trim}"/></g>
      </g>
      <path d="${sailor?'M64 50Q90 56 116 50L122 60L90 78L58 60Z':'M65 49Q90 55 115 49L119 59Q90 67 61 59Z'}" fill="${pants}" stroke="${trim}" stroke-width="1.7"/>
      <path d="M65 54Q90 60 115 54" stroke="${sleeve}" stroke-width="3" fill="none"/>`;
  }

  function portrait(i, kit, armed = false) {
    const field=window.__campusTailor.collection[kit];
    const polo = kit === "polo", formal = kit === "zhongshan", second = kit === "zh2z";
    const color = skins[i][1], id = "dfFace" + (armed ? "Live" : kit);
    const shine = "url(#" + id + "Light)", iris = "url(#" + id + "Iris)";
    const pant = field ? field.pants : !kit ? color : formal ? "#263b50" : second ? "#161c24" : polo ? "#517fcc" : "#18264c";
    const mirror = draw => [-1,1].map(s => `<g transform="translate(90 0) scale(${s} 1)">${draw(s)}</g>`).join("");
    const torso = "M90 8C107 8 112 22 109 38C106 54 119 60 125 77C137 107 139 133 116 145C102 153 78 153 64 145C41 133 43 107 55 77C61 60 74 54 71 38C68 22 73 8 90 8Z";
    const jacket = "M65 53Q90 60 115 53C123 69 143 99 132 130Q90 137 48 130C37 99 57 69 65 53Z";
    const arm = armed ? "M24 65C37 63 50 84 51 94Q53 108 31 117L24 104Q40 93 24 86Q16 72 24 65"
      : "M24 65C37 63 50 84 52 99Q53 111 41 127L34 124Q41 101 24 86Q16 72 24 65";
    const gloves = `<path fill="#605442" d="M-7 0Q-7-6 1-6Q9-5 7 2L5 8Q3 11 2 8Q0 12-2 8Q-5 10-5 5Q-10 6-7 0Z"/>
      <path fill="#887960" d="M-6 0Q-4-7 4-4L5-1Q-3-3-6 0Z"/>`;
    const uniform = !kit ? "" : field ? fieldJacket(field,id,jacket)+`<path d="${jacket}" fill="${shine}"/>` : `<path d="${jacket}" fill="${formal ? "#394f64" : polo ? "#517fcc" : "#f4f6ff"}"/>
      ${formal ? tunic(mirror) : second ? secondSchool() : polo ? `<path fill="#f4f6ff" d="M65 51Q90 59 115 51L127 75Q90 79 53 75Z"/>
        <path d="M53 75Q90 79 127 75" fill="none" stroke="#18264c" stroke-width="2"/>
        <path d="M51 81Q90 85 129 81" fill="none" stroke="#f4f6ff" stroke-width="3"/>
        <path fill="#fff" stroke="#94b4d5" d="M65 50L90 56L115 50L120 62L101 69L90 57L79 69L60 62Z"/>
        <path d="M61 60L79 66L89 57V73M119 60L101 66L92 57V73" fill="none" stroke="#517fcc" stroke-width="2"/>`
      : `<path d="M49 90L90 80L131 90" stroke="#18264c" stroke-width="7" fill="none"/>
        <path d="M47 97L90 87L133 97" stroke="#df1037" stroke-width="7" fill="none"/>
        <path d="M65 49Q90 56 115 49L118 57Q90 63 62 57Z" fill="#eff4ff" stroke="#bacad7"/>
        <path d="M64 52Q90 59 116 52M48 129Q90 135 132 129" fill="none" stroke="#df1037" stroke-width="1.8"/>
        <path d="M90 56V132M55 117L61 103M125 117L119 103" stroke="#bccbe0" stroke-width="3"/>
        <path d="M90 57V129" stroke="#fff" stroke-dasharray="1 1"/>
        <path d="M104 75Q111 74 115 69Q115 74 105 77Z" fill="#df1037"/>`}
      <path d="${jacket}" fill="${shine}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="${armed ? '0 0 180 202' : '28 2 124 120'}">
      <defs>
        <radialGradient id="${id}Light" cx=".36" cy=".25" r=".72">
          <stop stop-color="#fff" stop-opacity=".49"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".85" stop-color="#3c1c12" stop-opacity=".19"/><stop offset="1" stop-color="#24151e" stop-opacity=".39"/>
        </radialGradient>
        <radialGradient id="${id}Iris" cx=".37" cy=".7" r=".64">
          <stop stop-color="#98ee68"/><stop offset=".65" stop-color="#49ce60"/><stop offset="1" stop-color="#208b51"/>
        </radialGradient>
      </defs>
      ${armed ? `<ellipse cx="90" cy="190" rx="63" ry="7.5" fill="#040a13" fill-opacity=".53" stroke="#82d2ec" stroke-opacity=".32"/>
        <path d="M35 185Q90 175 145 185M63 198Q90 201 117 198" fill="none" stroke="#8cfcff" stroke-width="1.6"/>
        <path d="M46 84V45H48V84" fill="#141f26"/>
        <path d="M38 85L42 74H67V132H44L38 126Z" fill="#32404b" stroke="#151c26" stroke-width="2"/>
        <rect x="42" y="82" width="12" height="4" rx="1" fill="#79ffe7"/>
        ${mirror(()=>`<path d="M8 135L31 130Q29 151 33 182L22 184Q15 169 8 135Z" fill="${pant}"/>
          ${second ? '<path d="M28 130Q26 152 30 182" stroke="#f6f9ff" stroke-width="2.2" fill="none"/>' : ""}
          <path d="M9 135L31 130Q29 151 33 182L22 184Q15 169 9 135Z" fill="${shine}"/>
          <path d="M21 181Q28 179 33 181L39 185Q42 191 30 191Q18 191 21 181Z" fill="${formal ? "#1e2b36" : kit ? "#f4f6ff" : color}"/>
          <path d="M21 188Q30 190 39 187" stroke="${kit ? pant : '#844804'}" stroke-opacity=".74" stroke-width="2" fill="none"/>`)}` : ""}
      <path d="${torso}" fill="${color}"/>
      ${kit ? `<path d="M49 126Q90 120 131 126Q120 154 90 151Q60 154 49 126Z" fill="${pant}"/>` : ""}
      <ellipse cx="90" cy="95" rx="36" ry="29" fill="#ffe8c9"/>
      <path d="${torso}" fill="${shine}"/>
      ${uniform}
      ${mirror(()=>`<ellipse cx="11.5" cy="21.5" rx="5.45" ry="5.7" fill="${iris}" stroke="#2f844a" stroke-width=".6"/>
        <ellipse cx="10.7" cy="21.6" rx="3.1" ry="3.4" fill="#040908"/>
        <circle cx="10" cy="20.1" r=".94" fill="#fffdf4"/>
        <circle cx="12" cy="22.7" r=".48" fill="#f7ffce"/>`)}
      <path fill="none" stroke="#d98f25" stroke-width="1.7" d="M81 30Q90 32 99 30"/>
      <path fill="none" stroke="#46220b" stroke-width="1" stroke-linecap="round" d="M81 29.6Q90 31.4 99 29.6"/>
      ${mirror(s=>`<g transform="rotate(${armed ? s<0?20:10 : 0} 28 76)">
        <path d="${arm}" fill="${field ? field.sleeve : formal ? '#394f64' : kit==='track'?'#f4f6ff':color}"/>
        ${field ? `<path d="M29 73L41 66M33 81L46 74" stroke="${field.trim}" stroke-width="3"/>
          <path d="${armed?'M31 101L39 113':'M37 117L44 120'}" stroke="${field.pants}" stroke-width="4"/>`
        : formal ? `<path d="${armed ? 'M31 101L39 113' : 'M37 117L44 120'}" stroke="#1e3346" stroke-width="2"/>`
        : second ? `<path d="M24 65C37 63 50 84 51 94L36 101L24 86Q16 72 24 65" fill="#f7faff"/>
          <path d="M34 98L50 91" stroke="#161c24" stroke-width="3"/>`
        : kit ? `<path d="M24 65C37 63 50 84 51 94L36 101L24 86Q16 72 24 65" fill="#f4f6ff"/>
          <path d="M${polo?'32 67Q45 78 48 94':'32 73L45 76'}" fill="none" stroke="${polo?'#517fcc':'#df1037'}" stroke-width="5"/>
          <path d="M${polo?'29 68Q42 80 45 95':'32 78L47 81'}" fill="none" stroke="#18264c" stroke-width="${polo?1.8:5}"/>` : ""}
        <path d="${arm}" fill="${shine}"/>
        ${armed?"":`<g transform="translate(37 125)">${gloves}</g>`}</g>`)}
      ${armed ? `<g transform="rotate(16 90 102)">
        <path d="M22 89H51L60 84H95L101 90H133V94H158V91H174V103H158V100H133V105H103V110H72L63 125H53L58 105L46 100L26 106Z" fill="#172433" stroke="#0b121d" stroke-width="2"/>
        <path d="M27 91H52L49 97L27 102ZM56 89H96V101H56Z" fill="#506b76"/>
        <path d="M56 89H95M99 91H131M136 95H155M160 93H173" stroke="#a7bec8" stroke-width="2"/>
        <path d="M61 85V74H75V85H72V77H64V85Z" fill="#182b36" stroke="#708492"/>
        <path d="M66 82H70M85 97H94M160 99H166" stroke="#57e1ff" stroke-width="2"/>
        <path d="M76 106H99L103 125L98 129H78Z" fill="#314352" stroke="#121c25" stroke-width="2"/>
        <path d="M83 110V124M89 110V124M95 110V124M104 95V101M110 95V101M116 95V101M122 95V101M128 95V101" stroke="#0b141f" stroke-width="3"/>
        <g transform="translate(60 105)">${gloves}</g><g transform="translate(115 105)">${gloves}</g>
      </g>` : ""}
    </svg>`;
  }

  function mount(host,campus) {
    previewCampus=campus;
    const initial=deploymentLook(campus);
    host.innerHTML = `<style>${styles}</style>
      <div class="dfCast">
        <div class="dfCastModel" aria-live="polite"></div>
        <div class="dfCastGrid"></div>
      </div>`;
    const model = host.querySelector(".dfCastModel");
    const grid = host.querySelector(".dfCastGrid");
    function render({color, uniform}) {
      const [name, hex] = skins[color];
      const kitName = kits.find(([id]) => id === uniform)[1];
      model.style.setProperty("--skin", hex);
      model.innerHTML = portrait(color, uniform, true) + `<strong>${name} · ${kitName}</strong>`;
      if (grid.dataset.skin === hex) return;
      grid.dataset.skin = hex;
      for (const button of grid.querySelectorAll("[data-kit]")) {
        button.firstElementChild.outerHTML = portrait(color, button.dataset.kit);
      }
    }
    preview = picker(grid, initial, render, campus);
    render(preview.value());
  }
  window.__defenseCast = {mount, apply() {
    const look=preview.value();
    remember(previewCampus,look.uniform);
    apply(look);
  }};
})();
