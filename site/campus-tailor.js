// Additional campus outfits use the existing body, sleeves and trouser UV atlas.
// Geometry details share the torso's material and draw call, including on remote players.
(() => {
  "use strict";
  const ink="#171d30", charcoal="#303e50", linen="#f7f8fa";
  // Normalized embroidery from the white summer polo, shared with the lobby portrait.
  const crest = {
    blue:"#101932", gold:"#f6c315",
    disc:"M5 26C5 14 15 1 30 1C44 1 47 12 41 24C35 36 22 43 12 39C7 37 5 32 5 26Z",
    arrow:"M8 5L18 0L17 3C31 5 43 9 41 19C40 31 23 44 9 42C-4 40-2 28 9 27L25 26L24 31C14 31 3 30 3 35C4 41 21 42 31 32C44 19 38 14 28 11L16 8L15 12Z",
    name:"珠海二中"
  };
  function embroidery(c){
    c.save();
    c.translate(594,202);
    c.scale(1.18,1.34);
    c.translate(-22,-21);
    for(const [path,fill] of [[crest.disc,crest.blue],[crest.arrow,crest.gold]]){
      c.fillStyle=fill;
      c.fill(new Path2D(path));
    }
    c.fillStyle=crest.blue;
    c.textAlign="center";
    c.font='bold 18px "Kaiti SC","KaiTi","PingFang SC",sans-serif';
    c.fillText(crest.name,22,63,75);
    c.restore();
  }

  function atlas(style, c) {
    const suit=style==="zhongshan";
    const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const disc=(color,x,y,r)=>{
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
    };
    // The unpainted vertex-colour lookup at (512,1016) must stay white.
    rect("#fff",0,0,1024,1024);
    rect(suit?"#40526a":linen,0,0,1024,554);
    for(const x of [258,766]) {
      const g=c.createLinearGradient(x-117,0,x+117,0);
      g.addColorStop(0,"#14223900");g.addColorStop(.5,"#14223930");g.addColorStop(1,"#14223900");
      rect(g,x-117,0,234,550);
    }
    const seam=suit?"#203044":"#b9c8d6";
    for (const x of [18,1006]) rect(seam,x,94,2,391);
    rect(seam,0,475,1024,2);
    rect(suit?"#60758b":"#e2edf6",0,479,1024,2);
    const end=suit?496:202;
    rect(seam,499,36,26,end-36);
    rect(suit?"#475b70":linen,501,36,21,end-38);
    if(suit) {
      // Back yoke, tailored centre seam, and cuff tabs.
      for(const x of [0,810]) {
        rect("#2a394a",x,169,214,3);
        rect("#50627a",x,172,214,2);
      }
      rect("#40526a",0,570,330,195);
      rect("#273549",0,738,330,4);
      rect("#607690",0,743,330,2);
      for(const x of [28,54,80])disc("#1d2837",x,751,6);
    } else {
      embroidery(c);
      // Short white placket with a stitched end and a ribbed cuff.
      rect("#dae0e6",503,195,17,1);
      rect("#fcfcfa",0,570,330,130);
      rect("#e2e4e8",0,660,330,2);
      for(let x=0;x<330;x+=4)rect("#eef0f4",x,662,1,28);
      rect(ink,0,690,330,10);
    }
    rect(suit?charcoal:"#1c223d",0,796,330,175);
    if(!suit)rect(linen,74,796,12,175);
    else rect("#1e2a36",78,796,3,175);
    rect("#101820",0,965,330,8);
    rect("#d6dce6",0,992,330,2);rect(ink,0,995,330,4);
  }

  function details(style,low,strip,color) {
    const suit=style==="zhongshan",pi=Math.PI;
    const cloth=color(suit?"#435970":linen), edge=color(suit?"#62768b":ink);
    const shade=color(suit?"#223449":"#c1cad4");
    const rows=suit ? [[0,shade],[.13,cloth],[.75,cloth],[.79,edge],[.9,edge],[.93,cloth],[1,cloth]]
                    : [[0,shade],[.12,cloth],[.96,cloth],[1,shade]];
    strip(low?24:72,rows,(u,[v,tint])=>{
      const a=(u-.5)*(2*pi-(suit?.095:.31))+pi;
      return [a,.713+v*(suit?.081:.05)-.009*Math.cos(a),.02+.007*Math.sin(pi*v),tint];
    });
    if(!suit)for(const sign of [-1,1]){
      const piping=[[0,shade],[.04,cloth],[.105,cloth],[.11,edge],[.17,edge],[.18,cloth],
                    [.24,cloth],[.25,edge],[.31,edge],[.32,cloth],[1,cloth]];
      strip(low?12:32,piping,(u,[v,tint])=>{
        const t=sign>0?u:1-u;
        const bottom=.685+.036*t-.035*Math.max(0,1-Math.abs(t-.24)/.24);
        return [sign*(.074+t*1.64+.17*(1-v)*(1-t)),bottom+(.756-bottom)*v,.037-.009*v,tint];
      });
    }
    // Domed buttons and pocket flaps are part of the shirt mesh, not separate objects.
    const rim=color(suit?"#182535":"#8d9bab"),face=color(suit?"#adb9c0":"#ffffff");
    function button(angle,y,size,depth){
      strip(low?6:12,[[1,0,rim],[.83,.004,face],[.04,.006,face],[0,.006,face]],(u,[r,z,c])=>
        [angle+size*r*4.7*Math.cos(u*2*pi),y+size*r*Math.sin(u*2*pi),depth+z,c]);
    }
    if(suit){
      for(const y of [.708,.63,.55,.47,.39])button(0,y,.011,.022);
      for(const sign of [-1,1])for(const upper of [true,false]){
        const a=sign*(upper?.5:.57),y=upper?.62:.464,w=upper?.294:.342;
        strip(low?5:12,[[0,shade],[.05,cloth],[.94,cloth],[1,shade]],(u,[v,tint])=>
          [a+(2*u-1)*w,y-(upper?.084:.099)*(1-v)+.008*(1-v)*Math.pow(2*u-1,6),.022,tint]);
        strip(low?6:16,[[0,shade],[.09,edge],[.16,cloth],[.93,cloth],[1,edge]],(u,[v,tint])=>
          [a+(2*u-1)*(w+.012),y+.01-(1-v)*(.026+.01*(1-Math.abs(2*u-1))),.031-v*.005,tint]);
        button(a,y-.011,.0065,.034);
      }
    } else {
      for(const y of [.695,.64])button(0,y,.009,.02);
    }
  }
  window.__campusTailor={atlas,details,crest};
})();
