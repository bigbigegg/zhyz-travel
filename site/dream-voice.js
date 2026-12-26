// Room events queue live lines. Drafts are silent until their audition button is pressed.
(() => {
  "use strict";
  const voices={young:"青年",female:"女声",male:"男声",elder:"长者",child:"童声"};
  const cues=new Set(["welcome","listen","wish","clarify","draft","publish","rollback","failure"]);
  const maxLines=16; // Two full ticks, including the current live line.
  const $=id=>document.getElementById(id);
  const make=(tag,text="")=>Object.assign(document.createElement(tag),{textContent:text});
  const button=text=>Object.assign(make("button",text),{type:"button"});
  const queue=[];
  let session, current, guide, muted=false, hud, draft;

  const style=make("style",`
    #dreamHUD:has(#dreamSubtitle:not([hidden])) #dreamPin{display:none}
    #dreamHUD #dreamSubtitle{top:max(4%,env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);
      width:min(490px,40vw);padding:10px 15px 12px;border-radius:14px;
      border:1px solid #94e5ec50;background:linear-gradient(122deg,#0a2536f5,#102038ed);
      box-shadow:0 8px 26px #01132345;color:#f3fbff;overflow-wrap:anywhere}
    #dreamSubtitle .voiceRow,#extVoices .voiceRow{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    #dreamSubtitle strong,#extVoices strong{color:#96f4de;font-size:13px}
    #dreamSubtitle strong:before{content:"✦";margin-right:6px;color:#ffda91}
    #dreamSubtitle output,#extVoices output{font:500 12px/1.45 system-ui;color:#bcd6e5}
    #dreamSubtitle output[data-alert],#extVoices output[data-alert]{color:#ffda91}
    #dreamSubtitle output,#extVoices .voiceRow button{margin-left:auto}
    #dreamHUD #dreamSubtitle button,#extEditor #extVoices button{padding:5px 10px;border-radius:8px;
      color:#b8f4ed;border:1px solid #9ee4e652;background:#123f4b;font:600 12px/1.4 system-ui}
    #dreamHUD #dreamSubtitle button:hover,#extEditor #extVoices button:hover{background:#185e6b}
    #dreamSubtitle .voiceWords{margin-top:5px;font:500 16px/1.55 system-ui}
    #dreamHUD:has(#dreamSubtitle:not([hidden])) #extToast{top:34%}
    #extVoices{margin:10px 0;border:1px solid var(--rim);border-radius:10px;background:#102334}
    #extVoices>div{padding:9px 12px;overflow-wrap:anywhere;font-size:13px}
    #extVoices>div+div{border-top:1px solid var(--rim)}
    #extVoices .voiceWords{margin-top:4px;color:#d8e9f5}
    #extVoices output:not(:empty){display:block;margin-top:5px}
    @media(max-width:820px),(max-height:520px){
      #dreamHUD #dreamSubtitle{top:max(8%,env(safe-area-inset-top,0px));width:min(52vw,405px);padding:7px 11px}
      #dreamSubtitle .voiceWords{font-size:14px;line-height:1.45}
      #dreamHUD #dreamSubtitle button{padding:6px 9px}
    }
    @media(orientation:portrait){
      #dreamHUD #dreamSubtitle{width:min(92vw,490px);top:max(27%,env(safe-area-inset-top,0px))}
      #dreamHUD:has(#dreamSubtitle:not([hidden])) #extToast{top:16%}
    }
  `);
  document.head.append(style);

  function controls(root) {
    const row=make("div"), name=make("strong"), words=make("div"), status=make("output");
    row.className="voiceRow";
    words.className="voiceWords";
    words.setAttribute("aria-live","polite");
    const action=button("试听");
    row.append(name);
    root.append(row,words);
    return {root,row,name,words,status,action};
  }
  function subtitle() {
    if(hud)return hud;
    hud=controls(make("div"));
    hud.root.id="dreamSubtitle";
    hud.mute=button("静音");
    hud.mute.onclick=toggleMute;
    hud.row.append(hud.status,hud.action,hud.mute);
    $("dreamHUD").append(hud.root);
    return hud;
  }
  function valid(line) {
    return line?.type==="voice.say" && Object.hasOwn(voices,line.voice) &&
      typeof line.name==="string" && typeof line.text==="string" && line.text.trim();
  }
  function showLine(ui,line) {
    ui.name.textContent=line.name+" · "+voices[line.voice];
    ui.words.textContent=line.text;
  }
  function status(job,text,alert=false) {
    job.ui.status.textContent=text;
    job.ui.status.toggleAttribute("data-alert",alert);
  }

  // Ownership is per utterance, not just revision. Late fetch/play callbacks
  // must never resume a retired line, even after a preview in the same room.
  function release(job) {
    clearTimeout(job.timer);
    job.controller?.abort();
    if(job.audio) {
      job.audio.onended=job.audio.onerror=null;
      job.audio.pause();
      job.audio.removeAttribute("src");
      job.audio.load();
      job.audio=null;
    }
    if(job.url)URL.revokeObjectURL(job.url);
    job.url=null;
  }
  const welcome=$("wishVoiceToggle"), studio=$("extVoiceToggle");
  function switches() {
    for(const toggle of [studio,welcome]) {
      if(!toggle)continue;
      const retry=toggle===welcome && guide?.blocked;
      toggle.textContent=retry ? "▶ 播放开场白" : muted ? "声音关" : "声音开";
      toggle.title=retry ? "点击播放小愿的开场白" : muted ? "开启声音" : "关闭声音，仅显示字幕";
      toggle.setAttribute("aria-pressed",String(!muted));
    }
  }
  function endCue(job=guide) {
    if(!job || job!==guide)return;
    guide=null;
    release(job);
    switches();
  }
  async function speakCue(job) {
    job.blocked=false;
    switches();
    try {
      await job.audio.play();
    } catch(err) {
      if(job!==guide)return;
      if(job.id==="welcome" && err?.name==="NotAllowedError" && welcome) {
        job.blocked=true;
        switches();
      } else endCue(job);
    }
  }
  // Local guide clips have lower priority than character dialogue or auditions.
  // Never map arbitrary script text to a URL, or queue a delayed acknowledgement.
  function cue(id) {
    if(id===null)return endCue();
    if(!cues.has(id) || !session || muted || current || queue.length)return;
    endCue();
    try {
      const audio=new Audio();
      const job=guide={id,audio};
      audio.onended=audio.onerror=()=>endCue(job);
      audio.src="/audio/dream/"+id+".m4a";
      speakCue(job);
    } catch {
      endCue();
    }
  }
  if(studio)studio.onclick=toggleMute;
  if(welcome)welcome.onclick=()=>guide?.blocked ? speakCue(guide) : toggleMute();
  switches();
  function stop() {
    const job=current;
    if(!job)return;
    current=null;
    release(job);
    if(job.preview) {
      job.ui.action.textContent="试听";
      status(job,"");
    } else {
      job.ui.root.hidden=true;
      job.ui.action.onclick=null;
      job.ui.words.textContent=job.ui.name.textContent="";
    }
  }
  function next(job) {
    if(current!==job)return;
    stop();
    pump();
  }
  function schedule(job,fn,ms) {
    clearTimeout(job.timer);
    job.timer=setTimeout(()=>{if(current===job)fn(job);},ms);
  }
  function caption(job,message,alert=false) {
    if(current!==job)return;
    release(job);
    if(job.preview) {
      current=null;
      job.ui.action.textContent="重新试听";
      status(job,message,alert);
      pump();
    } else {
      job.ui.action.hidden=true;
      status(job,message,alert);
      schedule(job,next,Math.min(18000,Math.max(4000,job.line.text.length*230)));
    }
  }

  async function listen(job) {
    const audio=job.audio;
    if(!audio || current!==job)return;
    job.blocked=false;
    if(job.preview)job.ui.action.textContent="停止";
    else job.ui.action.hidden=true;
    status(job,"正在播放");
    schedule(job,j=>caption(j,"播放超时 · 仅字幕",true),90000);
    try {
      await audio.play();
    } catch(err) {
      if(current!==job || job.audio!==audio)return;
      if(err?.name!=="NotAllowedError")return caption(job,"语音播放失败",true);
      // Retry play() directly from a trusted click, using the same in-memory WAV.
      job.blocked=true;
      clearTimeout(job.timer);
      const locked=!job.preview && window.__campusDesktop?.locked?.();
      status(job,locked ? "先按 Esc，再点播放" : "浏览器需要手动播放",true);
      job.ui.action.textContent="▶ 播放";
      job.ui.action.hidden=false;
      if(!job.preview)job.ui.action.onclick=()=>listen(job);
      schedule(job,next,20000);
    }
  }

  async function generate(job) {
    const {voice,name,text}=job.line;
    const controller=job.controller=new AbortController();
    status(job,"Qwen 正在生成语音…");
    schedule(job,j=>caption(j,"语音生成超时",true),65000);
    try {
      const response=await fetch(session.path,{
        method:"POST",credentials:"same-origin",mode:"same-origin",cache:"no-store",redirect:"error",
        headers:{"X-Dream-Voice":"1","Content-Type":"application/json"},
        body:JSON.stringify({voice,name,text,preview:job.preview}),signal:controller.signal
      });
      if(current!==job || controller.signal.aborted)return;
      if(!response.ok) {
        const reason={401:"请重新登录",403:"当前无权播放",409:"玩法已变化",429:"请求过于频繁",
          503:"语音服务暂不可用"}[response.status];
        return caption(job,"语音生成失败"+(reason?" · "+reason:""),true);
      }
      const wav=await response.blob();
      if(current!==job || controller.signal.aborted)return;
      if(!wav.size)throw Error("empty audio");
      job.url=URL.createObjectURL(wav);
      const audio=job.audio=new Audio();
      audio.onended=()=>{if(job.audio===audio)next(job);};
      audio.onerror=()=>{if(job.audio===audio)caption(job,"语音播放失败",true);};
      audio.src=job.url;
      listen(job);
    } catch {
      if(!controller.signal.aborted)caption(job,"语音生成失败",true);
    }
  }

  function pump() {
    if(current || !queue.length || !session)return;
    endCue();
    const line=queue.shift(), ui=subtitle();
    const job=current={line,ui,preview:false};
    showLine(ui,line);
    ui.root.hidden=false;
    ui.action.hidden=true;
    ui.mute.hidden=!session.enabled;
    ui.mute.textContent=muted ? "开启声音" : "静音";
    if(!session.enabled)return caption(job,"未启用语音 · 仅字幕");
    if(muted)return caption(job,"已静音 · 仅字幕");
    generate(job);
  }
  function toggleMute() {
    muted=!muted;
    endCue();
    switches();
    if(current && !current.preview)queue.unshift(current.line);
    stop();
    pump();
  }
  function play(lines) {
    if(!session || !Array.isArray(lines))return;
    const limit=maxLines-(current && !current.preview ? 1 : 0);
    for(const line of lines) {
      if(queue.length>=limit)break;
      if(valid(line))queue.push(line);
    }
    if(queue.length && current?.preview && current.blocked)stop();
    pump();
  }

  function stopPreview() {
    if(current?.preview)next(current);
  }
  const editor=$("extEditor");
  editor?.addEventListener("close",()=>{
    if(editor.open)return;
    if(guide?.id!=="welcome")endCue();
    stopPreview();
  });
  function preview(lines) {
    stopPreview();
    const host=$("extVoices");
    if(!host)return;
    host.replaceChildren();
    const items=Array.isArray(lines) ? lines.filter(valid) : [];
    host.hidden=!session || !items.length;
    draft=items;
    if(host.hidden)return;
    for(const line of items) {
      const ui=controls(make("div"));
      showLine(ui,line);
      ui.row.append(ui.action);
      ui.root.append(ui.status);
      host.append(ui.root);
      if(!session.enabled) {
        ui.action.hidden=true;
        ui.status.textContent="未启用语音 · 仅字幕";
        continue;
      }
      ui.action.onclick=()=>{
        if(items!==draft || !session?.enabled)return;
        if(muted) {
          ui.status.textContent="已静音，请先开启声音再试听。";
          return;
        }
        if(current?.ui===ui)return current.blocked ? listen(current) : next(current);
        endCue();
        stop();
        ui.action.textContent="停止";
        generate(current={line,ui,preview:true});
      };
    }
  }
  function sync(room,state) {
    const path=Number.isSafeInteger(room) && state?.instance && Number.isSafeInteger(state.revision) ?
      "/api/admin/dream-voice/"+room+"/"+encodeURIComponent(state.instance)+"/"+state.revision : null;
    const enabled=state?.voiceEnabled===true;
    if(session?.path===path && session.enabled===enabled)return;
    queue.length=0;
    endCue();
    stop();
    session=path ? {path,enabled} : null;
    preview([]);
  }
  window.__dreamVoice={sync,play,preview,cue};
})();
