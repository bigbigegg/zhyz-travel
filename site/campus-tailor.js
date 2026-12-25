// Additional campus outfits use the existing body, sleeves and trouser UV atlas.
// Geometry details share the torso's material and draw call, including on remote players.
(() => {
  "use strict";
  const ink="#171d30", charcoal="#303e50", linen="#f7f8fa";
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
    const end=suit?496:210;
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
      // Simplified circular school mark embroidered on the wearer's left.
      const x=594,y=174;
      disc("#223960",x,y,22);disc("#fff",x,y,19);disc("#436887",x,y,16);
      c.textAlign="center";c.font="900 23px sans-serif";c.fillStyle="white";c.fillText("二",x,y+7);
      rect(linen,0,570,330,130);
      rect(ink,0,692,330,6);
      rect(ink,508,64,8,145);rect("#708097",510,90,4,18);
    }
    rect(suit?charcoal:"#1c223d",0,796,330,175);
    if(!suit)rect(linen,74,796,12,175);
    else rect("#1e2a36",78,796,3,175);
    rect("#101820",0,965,330,8);
    rect("#d6dce6",0,992,330,2);rect(ink,0,995,330,4);
  }

  function details(style,low,strip,color) {
    const suit=style==="zhongshan",pi=Math.PI;
    const cloth=color(suit?"#435970":ink), edge=color(suit?"#62768b":linen);
    const shade=color(suit?"#223449":"#0d1323");
    const rows=[[0,shade],[.13,cloth],[.75,cloth],[.79,edge],[.9,edge],[.93,cloth],[1,cloth]];
    strip(low?24:72,rows,(u,[v,tint])=>{
      const a=(u-.5)*(2*pi-(suit?.095:.31))+pi;
      return [a,.713+v*(suit?.081:.05)-.009*Math.cos(a),.02+.007*Math.sin(pi*v),tint];
    });
    if(!suit)for(const sign of [-1,1]){
      strip(low?10:24,[[0,shade],[.05,cloth],[.11,cloth],[.12,edge],[.21,edge],[.23,cloth],[1,cloth]],(u,[v,tint])=>{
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
    }
  }
  window.__campusTailor={atlas,details};
})();
