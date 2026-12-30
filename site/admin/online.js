// Draw the series from the same samples. Never bridge missing intervals.
window.createOnlineChart = function(api, showView) {
  "use strict";
  const $ = id => document.getElementById(id);
  const range = $("historyRange"), form = $("historyDates"), chart = $("historyChart");
  const legend = $("historyLegend"), note = $("historyNote"), stamp = $("historyStamp");
  const colors = ["#234170","#078975","#9761cb","#ce701a","#3973e4","#e54838"];
  const labels = ["总在线","自由漫游","僵尸模式","校园防线","生化大逃亡","烈焰救援"];
  const visible = labels.map(()=>true);
  let data, selected, request = 0, timer;
  const keys = labels.map((name,i)=>{
    const button = document.createElement("button");
    button.type="button";
    button.style.setProperty("--tone",colors[i]);
    button.innerHTML='<i></i>'+name+' <b>—</b>';
    button.setAttribute("aria-pressed","true");
    button.onclick=()=>{
      if(visible[i] && visible.filter(Boolean).length===1)return;
      visible[i]=!visible[i];
      button.setAttribute("aria-pressed",String(visible[i]));
      draw();
    };
    legend.append(button);
    return button.querySelector("b");
  });
  const pad=n=>String(n).padStart(2,"0");
  function time(ts, date=false) {
    const d=new Date(ts*1000);
    return (date?pad(d.getMonth()+1)+"/"+pad(d.getDate())+" ":"")+pad(d.getHours())+":"+pad(d.getMinutes());
  }
  const local=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  const values=([,a,b,c,d,e=0,old=0])=>[a+b+(c??0)+(d??0)+e+old,a,b,c,d,e];
  const left=32, top=13, bottom=171;
  function draw() {
    if(!data || !chart.clientWidth)return;
    const width=chart.clientWidth, right=width-10;
    const {points,start,end,interval}=data;
    const counts=points.map(values);
    const peak=Math.max(0,...counts.map(v=>v[0]));
    const high=Math.max(4,...counts.map(row=>Math.max(...row.filter((_,k)=>visible[k]))));
    const step=Math.ceil(high/4), x=t=>left+(right-left)*(t-start)/(end-start);
    const y=v=>bottom-(bottom-top)*v/(4*step);
    const nodes=[];
    chart.setAttribute("viewBox","0 0 "+width+" 202");
    for(let i=0;i<=4;i++){
      const at=y(i*step);
      nodes.push(`<path d="M${left} ${at}H${right}" stroke="#dbe4ee" stroke-dasharray="${i?'3 4':'none'}"/>
      <text x="${left-8}" y="${at+4}" text-anchor="end">${step*i}</text>`);
    }
    const dates=end-start>86400, ticks=width<420?2:dates?4:6;
    for(let i=0;i<=ticks;i++){
      const ts=start+(end-start)*i/ticks;
      nodes.push(`<text x="${x(ts)}" y="193" text-anchor="${i===0?'start':i===ticks?'end':'middle'}">${time(ts,dates).split(" ")[0]}</text>`);
    }
    const gap=i=>i===0 || points[i][0]-points[i-1][0]>interval*2.1;
    for(const k of labels.keys()){
      if(!visible[k])continue;
      const path=[];
      points.forEach(([ts],i)=>{
        if(counts[i][k]==null)return;
        const begin=gap(i)||counts[i-1][k]==null;
        const px=x(ts), py=y(counts[i][k]);
        path.push((begin?"M":"L")+px.toFixed(1)+" "+py.toFixed(1));
        if(begin&&(i===points.length-1||gap(i+1)||counts[i+1][k]==null))nodes.push(`<circle cx="${px}" cy="${py}" r="3" fill="${colors[k]}"/>`);
      });
      nodes.push(`<path d="${path.join(' ')}" fill="none" stroke="${colors[k]}" stroke-width="${k?1.8:2.8}" stroke-linejoin="round" stroke-dasharray="${['none','none','6 3','2 3','9 3','4 2'][k]}"/>`);
    }
    if(points.length){
      const index=selected??points.length-1;
      const px=x(points[index][0]);
      nodes.push(`<path d="M${px} ${top}V${bottom}" stroke="#a6c5ca80" stroke-dasharray="2 3"/>`);
      counts[index].forEach((value,k)=>{
        keys[k].textContent=value??"—";
        if(value==null)return;
        if(visible[k])nodes.push(`<circle cx="${px}" cy="${y(value)}" r="${k?3.4:4.4}" stroke="#fff" stroke-width="1.5" fill="${colors[k]}"/>`);
      });
      stamp.textContent=(selected==null && range.value!=="custom"?"当前 ":"")+time(points[index][0],true)+" · 峰值 "+peak+" 人";
      const period=interval>=3600?interval/3600+" 小时":interval/60+" 分钟";
      const unit=interval===30?"每 30 秒采样":"每 "+period+" 取总在线峰值时的各模式人数";
      note.textContent=unit+(points.some(p=>p[3]===null)
        ?" · 旧版合作模式人数仅计入总在线，无法分拆":" · 仅统计真人 · 缺失时段留空");
    }else{
      keys.forEach(el=>el.textContent="—");
      stamp.textContent="暂无记录";
      note.textContent="这段时间没有采样数据，请调整时间范围。";
    }
    chart.innerHTML=nodes.join("");
  }
  function inspect(e){
    if(!data?.points.length)return;
    const rect=chart.getBoundingClientRect();
    const t=data.start+(e.clientX-rect.left-left)/(rect.width-left-10)*(data.end-data.start);
    const index=data.points.reduce((best,p,i,a)=>Math.abs(p[0]-t)<Math.abs(a[best][0]-t)?i:best,0);
    if(index!==selected){selected=index;draw()}
  }
  chart.onpointermove=chart.onpointerdown=inspect;
  chart.onpointerleave=e=>{if(e.pointerType==="mouse"){selected=null;draw()}};
  chart.onkeydown=e=>{
    if(!data?.points.length||!["ArrowLeft","ArrowRight","End","Home"].includes(e.key))return;
    e.preventDefault();
    const last=data.points.length-1;
    selected=e.key==="Home"?0:e.key==="End"?last:Math.min(last,Math.max(0,(selected??last)+(e.key==="ArrowLeft"?-1:1)));
    draw();
  };
  new ResizeObserver(draw).observe(chart);
  function stop(){
    clearTimeout(timer);
    request++;
    data=null;
    selected=null;
    chart.replaceChildren();
    keys.forEach(el=>el.textContent="—");
    stamp.textContent="";
    note.textContent="正在加载在线趋势…";
  }
  async function load(){
    clearTimeout(timer);
    const id=++request;
    const opt=range.value;
    const params=new URLSearchParams({range:opt,campus:$("campus").value});
    if(opt==="custom"){
      const a=Date.parse($("historyFrom").value), b=Date.parse($("historyTo").value);
      if(!(a<b && a>=Date.now()-30*86400000 && a<Date.now())){
        stop();note.textContent="请选择最近 30 天内的有效时间范围。";return;
      }
      params.set("start",Math.floor(a/1000));
      params.set("end",Math.floor(b/1000));
    }
    try{
      const r=await api("GET","/api/admin/online-history?"+params);
      if(id!==request)return;
      if(r.status===401)return showView("login");
      if(r.status===403)return showView("change");
      if(r.status!==200 || !Array.isArray(r.data.points))throw Error();
      data=r.data;
      selected=null;
      draw();
    }catch{
      if(id!==request)return;
      note.textContent="在线趋势暂时无法加载，请稍后重试。";
    }
    if(opt!=="custom")timer=setTimeout(load,30000);
  }
  range.onchange=()=>{
    stop();
    const custom=range.value==="custom";
    form.hidden=!custom;
    if(custom&&!$("historyFrom").value){
      $("historyFrom").value=local(new Date(Date.now()-6*3600000));
      $("historyTo").value=local(new Date());
    }
    load();
  };
  form.onsubmit=e=>{e.preventDefault();load()};
  return {load,stop};
};
