const assert = require("node:assert/strict");
global.window = {};
let saved = {name:"访客", enabled:false, color:9};
global.localStorage = {
  getItem() { return JSON.stringify(saved); },
  setItem(key, value) { assert.equal(key, "zhyz.look.v2"); saved = JSON.parse(value); }
};
require("../site/appearance.js");
const {normalize, profile, apply, shuffle, kits, skins} = window.__campusAppearance;
assert.deepEqual(normalize(profile()), {color:0, uniform:"track"});
assert.deepEqual(normalize({color:8}), {color:0, uniform:"polo"});
assert.deepEqual(normalize({color:3}), {color:3, uniform:""});
assert.deepEqual(normalize({color:"2", uniform:"invalid"}), {color:0, uniform:""});
apply({color:5, uniform:"track"});
assert.deepEqual(saved, {name:"访客", enabled:false, color:5, uniform:"track"});

const combos = kits.flatMap(([uniform]) => skins.map((_, color) => ({color, uniform})));
assert.equal(combos.length, 80);
assert.deepEqual(kits.map(([id]) => id), ["", "polo", "track", "zh2z", "zhongshan", "coast", "arch", "lake", "palm", "loop"]);
const {signature} = window.__campusAppearance;
require("../site/campus-tailor.js");
const fields=Object.keys(window.__campusTailor.collection);
assert.deepEqual(Object.keys(signature).sort(),Object.keys(require("../maps/catalog.json")).sort());
assert.deepEqual(Object.values(signature).slice(2),fields);
for (const name of Object.values(signature)) assert.equal(normalize({uniform:name}).uniform,name);
for (const look of combos) {
  apply(look);
  assert.deepEqual(saved, {name:"访客", enabled:false, ...look});
  assert.deepEqual(normalize(profile()), look);
}
const random = Math.random;
try {
  for (const current of combos) {
    const choices = new Set(combos.map(look => JSON.stringify(look)));
    choices.delete(JSON.stringify(current));
    for (let i = 0; i < combos.length - 1; i++) {
      Math.random = () => (i + 0.5) / (combos.length - 1);
      assert.ok(choices.delete(JSON.stringify(shuffle(current))));
    }
    assert.equal(choices.size, 0);
  }
} finally { Math.random = random; }
console.log("Appearance: legacy profiles and 80 × 79 shuffle outcomes passed");

apply({color:3,uniform:'polo'});
const byCampus=new Map();
global.localStorage={
  getItem: key=>key==="zhyz.look.v2"?JSON.stringify({color:3,uniform:"polo"}):byCampus.get(key)??null,
  setItem: (key,value)=>byCampus.set(key,value)
};
const {deploymentLook,remember}=window.__campusAppearance;
for(const [campus, uniform] of Object.entries(signature))
  assert.deepEqual(deploymentLook(campus),{color:3,uniform});
remember("east","");
remember("zju","track");
assert.equal(deploymentLook("east").uniform,"");
assert.equal(deploymentLook("zju").uniform,"track");
assert.equal(deploymentLook("sysu").uniform,"coast");
