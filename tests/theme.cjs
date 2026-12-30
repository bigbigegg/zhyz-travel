// Verify the loader never publishes part of a material set or touches the
// renderer when the optional theme isn't selected.
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = file => fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const packs = new Set(Object.values(require("../tools/glb_uv_audit.json")).map(row => row.pack));
const entries = [...packs].flatMap(name => ["diff","nor","arm"].map(plane => [name,plane,1]));
function pack(index) {
  const json = Buffer.from(JSON.stringify(index));
  const data = Buffer.alloc(8 + json.length + index.length);
  data.write("PBR1");
  data.writeUInt32LE(json.length,4);
  json.copy(data,8);
  return data.buffer;
}
async function test() {
  for (const dusk of [false,true]) {
    let loaded=0;
    const window = {
      __campusEntry:Promise.resolve(),
      __DEPLOY_CONFIG__:{assetUrls:{"/local-assets/dusk-a6a4b6e67b1b8bef.pack":"https://example.invalid/pack"}},
      __campusLookDevLoadPbrPacks:async()=>{loaded++}
    };
    const fetch = async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(3219836)});
    vm.runInNewContext(source("theme.js"),{window,AbortController,fetch,setTimeout,clearTimeout});
    const theme=window.__campusTheme;
    assert.equal(theme.select(dusk),true);
    await theme.ready;
    assert.equal(theme.select(!dusk),false);
    assert.equal(theme.bytes,dusk?3219836:0);
    assert.equal(loaded,dusk?1:0);
  }
  const window = {location:{search:""}};
  let badImage = true;
  class Image {
    width=512;
    height=512;
    async decode(){ if(badImage) throw Error("Bad JPEG"); }
  }
  vm.runInNewContext(source("lookdev.js"), {window,URLSearchParams,TextDecoder,Blob,Image,URL});
  const load = window.__campusLookDevLoadPbrPacks;
  const hooks = ["__campusLookDevPreMerge","__campusLookDevBuildPbrArrays","__initCampusLookDev"];
  const inactive = () => hooks.forEach(h => assert.equal(window[h],undefined));
  inactive();
  assert.equal(entries.length,30);
  await assert.rejects(load(pack(entries.slice(1))),/index/);
  await assert.rejects(load(pack([entries[1],...entries.slice(1)])),/plane/);
  await assert.rejects(load(pack(entries).slice(0,-1)),/plane/);
  await assert.rejects(load(pack(entries)),/Bad JPEG/);
  inactive();
  badImage = false;
  await load(pack(entries));
  for(const h of hooks)assert.equal(typeof window[h],"function");
  console.log("Theme: missing, duplicate, truncated and undecodable planes rejected before activation");
}
test().catch(err => {console.error(err);process.exitCode=1});
