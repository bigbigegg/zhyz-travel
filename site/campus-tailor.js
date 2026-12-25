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

  // Coordinates are shared by the portrait and the fabric atlas. Each motif is
  // centred on (0,0) so it can be embroidered on the chest and on the back.
  const collection = {
    coast: {
      body:"#12677d", sleeve:"#e5f4ec", trim:"#6ff0d2", pants:"#112f49", number:"03", collar:"sailor",
      mark:"M-10 3Q-6 -5 1 -5L4 -10L5 -4Q9 -3 11 0Q4 -1 1 2L-3 6L-3 2L-8 5L-11 8ZM-10 9Q-5 5 0 7T11 6Q6 11 0 9T-10 9Z",
      panels:[["sleeve","M8 45H172V76Q132 61 90 76Q48 91 8 76Z"],
        ["trim","M8 80Q48 95 90 80T172 80V86Q132 71 90 86T8 86Z"],
        ["pants","M8 123Q60 122 92 104T172 103V136H8Z"]]
    },
    arch: {
      body:"#8d3036", sleeve:"#ffefd0", trim:"#ffc163", pants:"#292939", number:"04", collar:"varsity",
      mark:"M-12 -6L-7 -5L0 -9L7 -5L12 -6L9 -2H-9ZM-10 0H10V2H-10ZM-9 3H-6V9H-9ZM-3 3H0V9H-3ZM5 3H8V9H5Z",
      panels:[["pants","M5 40H175V64L130 72L90 60L50 72L5 64Z"],
        ["trim","M10 68L50 76L90 64L130 76L170 68V70L130 78L90 66L50 78L10 70Z"],
        ["sleeve","M47 105L54 102L66 120L60 123ZM133 105L126 102L114 120L120 123Z"]]
    },
    lake: {
      body:"#342969", sleeve:"#57469c", trim:"#c6b2ff", pants:"#1a1b40", number:"05", collar:"stand",
      mark:"M-12 -8L-2 -4L1 -8L3 -7L2 -3L12 -8L8 -1L0 4L-7 -1ZM-9 5H9L5 7H-5ZM-4 9H4L2 11H-2Z",
      panels:[["sleeve","M4 95L49 91L71 73L90 85L117 61L176 103V133H4Z"],
        ["pants","M4 102L65 84L90 98L108 84L176 102V133H4Z"],
        ["trim","M4 106L60 97L90 107L120 97L176 106V109L120 100L90 110L60 100L4 109Z"]]
    },
    palm: {
      body:"#135447", sleeve:"#0a3533", trim:"#ffda66", pants:"#122d32", number:"06", collar:"varsity",
      mark:"M0 -3Q-11 -3 -11 3Q-8 0 -2 0L-5 11H-1L1 0Q7 2 8 6Q10 0 4 -3L12 -2Q10 -8 2 -6Q1 -10 -5 -11L-2 -6Q-9 -9 -11 -4Z",
      panels:[["sleeve","M10 46H170V69L90 99L10 69Z"],
        ["trim","M8 60L90 92L172 60V66L90 98L8 66ZM8 70L90 102L172 70V72L90 104L8 72Z"]]
    },
    loop: {
      body:"#273449", sleeve:"#435873", trim:"#ff7439", pants:"#141d2b", number:"07", collar:"stand",
      mark:"M0 -11A11 11 0 1 1 -10 5L-6 5A8 8 0 1 0 0 -8ZM-12 2L-3 -6L-4 -1L6 -1L-4 8L-2 2Z",
      panels:[["trim","M8 38H93L48 94L8 111ZM101 48H108L43 125H36Z"],
        ["sleeve","M96 78H132V105L116 111H96Z"],
        ["pants","M96 79H132V85H96ZM99 113H137V119H99Z"]]
    }
  };

  function fieldAtlas(kit,c) {
    const {body,sleeve,trim,pants,mark,collar}=kit;
    const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    function patch(x,y,size) {
      c.save();
      c.translate(x,y);
      c.scale(size,size*1.12);
      c.fillStyle=pants;
      c.strokeStyle=trim;c.lineWidth=.9;
      c.beginPath();c.arc(0,0,15,0,Math.PI*2);c.fill();c.stroke();
      c.fillStyle=trim;c.fill(new Path2D(mark));
      c.restore();
    }
    fill("#fff",0,0,1024,1024);
    fill(body,0,0,1024,554);
    c.save();
    c.beginPath();c.rect(0,0,1024,495);c.clip();
    c.translate(512,268);c.scale(5.45,5.6);c.translate(-90,-94);
    for(const [part,path] of kit.panels){
      c.fillStyle=kit[part];c.fill(new Path2D(path));
    }
    c.restore();
    // The rear seam crosses the atlas boundary. Duplicate the badge across it.
    for(const x of [16,1008]){
      c.save();
      c.translate(x,0);
      // A continuous back panel hides the cut ends of the front graphics.
      for(const [inset,tint] of [[0,pants],[5,trim],[9,body]]){
        const w=191-inset;
        c.fillStyle=tint;
        c.beginPath();
        c.moveTo(-w,90);c.lineTo(w,90);c.lineTo(w-32,396);
        c.lineTo(0,455-inset);c.lineTo(32-w,396);
        c.closePath();c.fill();
      }
      c.restore();
      fill(sleeve,x-220,35,440,104);
      fill(trim,x-222,139,444,6);
      patch(x,254,5.5);
      c.fillStyle=trim;c.font="900 30px system-ui";c.textAlign="center";
      c.fillText("2126   /   "+kit.number,x,396);
    }
    for(const x of [270,754]){
      const g=c.createLinearGradient(x-85,0,x+85,0);
      g.addColorStop(0,"#03152b00");g.addColorStop(.5,"#03152b55");g.addColorStop(1,"#03152b00");
      fill(g,x-85,0,170,490);
    }
    const end=collar==="sailor"?190:465;
    fill(pants,503,40,18,end);
    fill("#ffffff60",510,40,3,end);
    if(collar==="stand"){
      for(let y=65;y<465;y+=6) fill("#efffff91",507,y,9,2);
      fill(trim,506,136,12,30);
    }
    patch(605,208,2.13);
    fill(pants,0,458,1024,42);
    fill(trim,0,467,1024,6);
    fill(trim,0,480,1024,2);
    fill(sleeve,0,570,330,195);
    for(const y of [625,639,746])fill(trim,0,y,330,7);
    fill(pants,0,730,330,11);
    fill(pants,0,796,330,175);
    fill(body,58,796,39,168);
    fill(trim,69,796,6,168);
    fill(trim,0,987,330,6);
    fill(pants,0,994,330,6);
  }

  function fieldDetails(kit,low,strip,color) {
    const edge=color(kit.trim),rib=color(kit.pants),cloth=color(kit.sleeve);
    const high=kit.collar==="stand",sailor=kit.collar==="sailor";
    const bands=[[0,rib],[.12,rib],[.14,edge],[.24,edge],[.27,cloth],[.72,cloth],[.75,edge],[.86,edge],[.89,rib],[1,rib]];
    strip(low?24:64,bands,(u,[v,tint])=>{
      const a=(u-.5)*(Math.PI*2-.13)+Math.PI;
      return [a,.712+v*(high?.091:.05)-.013*Math.cos(a),.023+.009*Math.sin(v*Math.PI),tint];
    });
    if(sailor)for(const side of [-1,1]){
      strip(low?10:26,[[0,rib],[.08,rib],[.09,edge],[.18,edge],[.2,rib],[1,rib]],(u,[v,tint])=>{
        const t=side>0?u:1-u;
        const base=.61+.1*t;
        return [side*(.055+t*1.83),(1-v)*base+v*.748,.036-v*.005,tint];
      });
    }
    if(kit.collar==="varsity")for(const y of [.688,.61,.532,.454,.383]){
      strip(low?6:10,[[1,0,rib],[.81,.003,edge],[0,.005,edge]],(u,[r,z,tint])=>
        [.045*r*Math.cos(2*Math.PI*u),y+.009*r*Math.sin(2*Math.PI*u),.021+z,tint]);
    }
  }

  function atlas(style, c) {
    if(collection[style])return fieldAtlas(collection[style],c);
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
    if(collection[style])return fieldDetails(collection[style],low,strip,color);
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
  window.__campusTailor={atlas,details,crest,collection};
})();
