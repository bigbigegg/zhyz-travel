// Run from the project root after changing the tour's stair/bridge definitions.
const fs = require("node:fs");
const source = fs.readFileSync("site/tour-3c5557f5aaed.js", "utf8");
// Load the same isolated navigation bundle used by the viewer. This keeps
// mirrored, transverse and curved stairs in lockstep with the actual model.
function section(a,b) {
  const start = source.indexOf(a), end = source.indexOf(b,start);
  if (start < 0 || end < 0) throw Error("Missing navigation section "+a);
  return source.slice(start,end);
}
const {cores, walkways, pt, stairLine} = require("node:vm").runInNewContext(
  section("var qt={","function hl([i,e,t]") +
  section("/* zh1z-navigation */","var Ul={type:") +
  "({...qt,pt:r2,stairLine:zh1zStairLine})", {}, {timeout: 5000});
const paths = [], gates = [];
const world = p => {
  if (p.length !== 3 || !p.every(Number.isFinite)) throw Error("Invalid stair point "+p);
  return [p[0],p[2],-p[1]].map(n=>+n.toFixed(2));
};
// The outdoor grid excludes building interiors. Extend a recessed lobby
// along its local approach axis instead of sending pursuers through a wall.
const grid = JSON.parse(fs.readFileSync("server/nav_grid.json","utf8"));
const bits = Buffer.from(grid.bits, "base64");
function accessible(point) {
  const [x,,z] = world(point);
  const col = Math.floor((x-grid.minX)/grid.cell), row = Math.floor((z-grid.minZ)/grid.cell);
  if (col<0 || col>=grid.cols || row<0 || row>=grid.rows) return false;
  const index = col*grid.rows+row;
  return bits[index>>3] & (1<<(index&7));
}
function connectGate(core, door) {
  if (accessible(door)) return gates.push(door);
  for (let step=1;step<=16;step++) {
    const entry = pt(core,0,1.34+step*.25,.12);
    if (!accessible(entry)) continue;
    gates.push(entry);
    paths.push([entry,door]);
    return;
  }
  throw Error("No accessible stair entrance: "+core.name+" "+core.desc);
}
const roots = cores.map(c => {
  const floors = [];
  for (let i = 0; i < c.n; i++) {
    const a = i < c.start ? cores[c.lower] : c;
    const h = c.z + i * c.step;
    const point = ([x,y,f]) => pt(a,x,y,h+f*c.step);
    const door = c.broad ? [...c.roots[i],h] : point([0,1.34,0]);
    floors.push(door);
    if (i === 0 && h < 1) connectGate(a,door);
    if (!a.facility) {
      for (const branch of [a.wash,a.sleep || a.room]) {
        if (branch?.length) paths.push([door,...branch.map(([x,y])=>[x,y,h])]);
      }
    }
    if (i === c.n-1) continue;
    const flight = c.broad ? c.flights[i] : stairLine(a).map(point);
    const top = c.broad ? [...c.roots[i+1],h+c.step] : point([0,1.34,1]);
    paths.push([door,...flight,top]);
    if (i+1 === c.start) paths.push([top,...c.transfer.map(p=>[...p,h+c.step]),
      [c.x-1.34*Math.sin(c.a),c.y+1.34*Math.cos(c.a),h+c.step]]);
  }
  return floors;
});
for (const w of walkways) for (const level of w.levels) {
  const h = roots[Object.values(w.doors)[0]][level-1][2];
  for (const chain of w.chains) paths.push(chain.map(key => {
    const index = w.doors[key];
    if (index != null) return roots[index][level-1];
    const [x,y,z=h] = w.points[key];
    return [x,y,z];
  }));
}
// Central front steps, then across the first landing to the two stairwells.
const foot = [-99.8,192,.05], landing = [-102.2,197.7,2.15];
gates.push(foot);
const arch = k => roots[cores.findIndex(c=>c.k===k && c.desc==="拱门侧")][0];
paths.push([foot,[-100.3,193.3,.06],landing,arch(27)],
           [landing,arch(29)],[landing,[-106.64,211.4,2.18]]);
fs.writeFileSync("server/stairs.json",JSON.stringify({gates:gates.map(world),paths:paths.map(p=>p.map(world))})+"\n");
