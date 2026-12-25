// From the repository root: npm --prefix maps install && node tools/sync-zh1z.cjs ../zh1z-campus
// Import only the upstream navigation modules and their data. Keep this game's
// renderer, input, networking, avatars, combat and lazy multi-campus loader.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const src = path.resolve(process.argv[2] || path.join(root, "../zh1z-campus"), "src");
const esbuild = require(require.resolve("esbuild", {paths:[path.join(root, "maps")]}));
const tour = path.join(root, "site/tour-3c5557f5aaed.js");
const files = {
  qt:"routes", B1:"rooms", Yt:"ground", R8:"labels", Fs:"scenes", pe:"night", et:"campus-spec"
};
// Public names of the navigation components consumed by the bundled viewer.
const imports = {
  walk: {t2:"cores", s5:"washes", r5:"entrances", O1:"clamp", r2:"pt", r0:"local",
         ui:"lerp", X2:"dist", o0:"plan", zh1zStairLine:"stairLine"},
  outdoors: {P8:"onGallery", o5:"places", gi:"building", v1:"routeGraph", Zs:"indoorAt", Dl:"travel"},
  campus: {vi:"presets", I7:"N", l5:"roomTitle", bi:"landings", ql:"heightAt",
           C1:"isVenue", kr:"towerStops", Mi:"venueText", Si:"lookAtStop", Cr:"shopNext", Rr:"starts"}
};

let source = fs.readFileSync(tour, "utf8");
function replaceSection(start, end, replacement) {
  const a = source.indexOf(start), b = source.indexOf(end,a+start.length);
  if (a < 0 || b < 0 || source.lastIndexOf(start) !== a || source.lastIndexOf(end) !== b)
    throw Error("Tour navigation boundary missing or ambiguous: " + start + " … " + end);
  source = source.slice(0,a) + replacement + source.slice(b);
}

async function main() {
  const data = Object.entries(files).map(([id, name]) => {
    const json = JSON.parse(fs.readFileSync(path.join(src,name+".json"),"utf8"));
    return "var "+id+"="+JSON.stringify(json)+";";
  }).join("\n");
  const entry = Object.entries(imports).map(([file, names]) =>
    "export {"+Object.entries(names).map(([id,name])=>name+" as "+id).join(",")+"} from './"+file+".js';").join("\n");
  const built = await esbuild.build({
    stdin:{contents:entry,resolveDir:src}, write:false, bundle:true, minify:true,
    format:"iife", globalName:"zh1zNavigation", charset:"utf8", target:"es2022",
    plugins:[{
      name:"shared-campus-data",
      setup(build) {
        // Do not embed duplicate copies. The viewer, pathfinder and snapshots
        // must refer to the exact same room and staircase objects.
        build.onLoad({filter:/[/\\]campus-data\.js$/}, () => ({
          contents:"export const layout=qt, rooms=B1, field=Yt, labels=R8, places=Fs, plan=pe, mapSpec=et;"
        }));
      }
    }]
  });
  const ids = Object.values(imports).flatMap(m=>Object.keys(m));
  const navigation = built.outputFiles[0].text + "var {"+ids.join(",")+"}=zh1zNavigation;";
  const check = vm.runInNewContext(data+navigation+"({t2,B1,v1,Rr,o5,et})", {}, {timeout:5000});
  for (const core of check.t2) {
    const graph = check.v1(core);
    if (!graph.nodes.every(p=>p.length===3 && p.every(Number.isFinite))) throw Error("Invalid route in "+core.name);
  }
  for (const [id,start] of check.Rr) {
    if (![...start.position,...start.look].every(Number.isFinite)) throw Error("Invalid start "+id);
  }
  const marker = "/* zh1z-navigation */";
  replaceSection("var qt={","function hl([i,e,t]",data+"\n");
  // Replace the original, inlined esbuild chunks once. Future refreshes use
  // the explicit marker and retain the remainder of the bundle verbatim.
  if (!source.includes(marker)) {
    replaceSection('var vi=[["全校"', "var ec,T0,h2,Wr,", "");
    replaceSection("var{cores:xl,walkways:tg}=qt", "var Ul={type:", marker);
  }
  replaceSection(marker,"var Ul={type:",marker+"\n"+navigation+"\n");
  new vm.Script(source);
  fs.writeFileSync(tour, source);
  console.log("Refreshed zh1z:", check.t2.length,"stair cores,",check.B1.length,"rooms,",check.Rr.size,"starts.");
}
main().catch(e=>{console.error(e);process.exitCode=1});
