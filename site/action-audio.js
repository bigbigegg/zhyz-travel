// 动作音效共享播放设备。手机端在用户手势内解锁，通话或切到后台后可恢复。
(() => {
  "use strict";
  let context = null;

  function getContext() {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try {
      if (!context || context.state === "closed") context = new Ctor();
      if (context.state === "suspended" || context.state === "interrupted") {
        context.resume().catch(() => {});
      }
      return context;
    } catch {
      return null;
    }
  }

  for (const type of ["pointerdown", "touchend", "keydown"]) {
    window.addEventListener(type, getContext, { capture: true, passive: true });
  }

  // 一个单声道文件，按秒切分。加载时解码一次，播放只创建轻量的源节点。
  const clips = {
    flight: [0, 1.18, 0.52],
    // 三剑共用短破风段，避开持续的有调尾音。
    cut: [1.54, 0.19, 0.54],
    hit: [2.40, 0.34, 0.76],
  };
  let buffer = null;
  const active = new Map();

  async function load(url, minimum) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    try {
      const response = await fetch(url, { cache: "force-cache", signal: controller.signal });
      if (!response.ok) throw Error("audio HTTP " + response.status);
      const bytes = await response.arrayBuffer();
      const decoder = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 24000);
      const decoded = await new Promise((resolve, reject) => decoder.decodeAudioData(bytes, resolve, reject));
      if (decoded.duration < minimum) throw Error("incomplete action audio");
      return decoded;
    } finally {
      clearTimeout(timer);
    }
  }

  async function preload(remote, local) {
    if (!window.OfflineAudioContext && !window.webkitOfflineAudioContext) return false;
    for (const url of remote ? [remote, local] : [local]) {
      try {
        buffer = await load(url, 2.739);
        return true;
      } catch {}
    }
    console.warn("动作音效未能加载");
    return false;
  }

  function play(name, delay = 0) {
    if (!buffer || !clips[name] || document.hidden) return;
    try {
      const ctx = getContext();
      if (!ctx) return;
      const [offset, duration, level] = clips[name];
      const at = ctx.currentTime + delay;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = level;
      if (name === "cut") {
        gain.gain.setValueAtTime(level, at + 0.125);
        gain.gain.linearRampToValueAtTime(0, at + duration);
      }
      source.connect(gain).connect(ctx.destination);
      const previous = active.get(name);
      if (previous) previous.stop(at);
      active.set(name, source);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
        if (active.get(name) === source) active.delete(name);
      };
      source.start(at, offset, duration);
    } catch {}
  }


  // 每种声带只合成一次。气声与不规则的声门脉冲通过两个口腔共振峰，
  // 近距离能听清嘶吼，远处依靠中频辨别来源，小扬声器也能还原。
  // 时长、基频、第一和第二共振峰、气声比例、断续频率。
  const calls = {
    groan: [.89, 91, 510, 1080, .33, 0],
    gasp: [.51, 148, 730, 1560, .46, 0],
    roar: [1.23, 61, 335, 820, .24, 0],
    bark: [.56, 114, 440, 1190, .31, 3.3],
    hiss: [.69, 193, 1070, 2950, .87, 8.5],
    screech: [.78, 254, 870, 2130, .34, 4.6],
    wail: [1.13, 166, 558, 1560, .28, 0],
  };
  const families = new Map([
    ["runner","gasp"], ["hopper","bark"], ["tank","roar"],
    ["sprinter","gasp"], ["leaper","gasp"], ["brood","roar"], ["bastion","roar"],
    ["brute","roar"], ["hound","bark"], ["stalker","bark"], ["spitter","hiss"],
    ["mantis","hiss"], ["scout","screech"], ["manta","screech"], ["lancer","screech"],
    ["herald","wail"], ["oracle","wail"]
  ]);
  const voices = new Map(), calling = new Set(), recent = new Map();
  function voice(ctx, family) {
    if (voices.has(family)) return voices.get(family);
    const [seconds, pitch, low, high, air, pulses] = calls[family];
    const rate = 16000, size = Math.round(seconds * rate);
    const clip = ctx.createBuffer(1, size, rate);
    const samples = clip.getChannelData(0);
    const turn = 2 * Math.PI;
    let phase = 0, flutter = 0, breath = 0, peak = 0;
    let a = 0, b = 0, c = 0, d = 0, f1 = 0, f2 = 0;
    for (let i = 0; i < size; i++) {
      const u = i / (size - 1), t = i / rate;
      const noise = Math.random() * 2 - 1;
      flutter += .013 * (noise - flutter);
      breath += .28 * (noise - breath);
      const opening = Math.sin(Math.PI * Math.pow(u, .66));
      const throat = 1 + .14 * Math.sin(t * 177) + .09 * Math.sin(t * 87) + flutter;
      phase += turn * pitch / rate * (.8 + .54 * opening - .24 * u) * throat;
      const rasp = Math.max(0, Math.sin(phase)) ** 5 * (1 + .53 * Math.sin(phase * .49));
      const excitation = (1 - air) * (rasp - .17) + air * (noise - breath * .55);
      if (!(i % 32)) {
        f1 = 1.93 * Math.cos(turn * low / rate * (.76 + .48 * opening));
        f2 = 1.88 * Math.cos(turn * high / rate * (1.2 - .28 * opening));
      }
      const chest = .07 * excitation + f1 * a - .932 * b;
      const mouth = .12 * excitation + f2 * c - .884 * d;
      b = a; a = chest; d = c; c = mouth;
      const breaks = pulses ? .18 + .82 * (.5 + .5 * Math.sin(t * turn * pulses)) ** 2 : 1;
      const env = Math.min(1, t * 38, (1 - u) * 6) * (.36 + .64 * opening) * breaks;
      samples[i] = env * Math.tanh((chest + .76 * mouth + .14 * breath) * 1.8);
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    const level = .86 / Math.max(.01, peak);
    for (let i = 0; i < size; i++) samples[i] *= level;
    voices.set(family, clip);
    return clip;
  }

  let nextCall = 0;
  window.__creatureAudioTick = (now, camera) => {
    // 音频设备只由已有的交互事件解锁。巡检空场时最多每秒取五次位置。
    const ctx = context;
    if (!ctx || ctx.state !== "running" || document.hidden || !camera?.position ||
        now < nextCall || calling.size >= 2) return;
    nextCall = now + 200;
    const peers = window.__campusWorld?.getRemotePlayers?.();
    if (!peers?.length) return;
    for (const [id, until] of recent) if (until <= now) recent.delete(id);
    const eye = camera.position;
    let chosen, best = Infinity;
    for (const p of peers) {
      if (p[6] !== "zombie" || recent.has(p[4])) continue;
      const dx = p[0] - eye.x, dy = p[1] + 1.25 - eye.y, dz = p[2] - eye.z;
      const boss = p[7] === "brood", radius = boss ? 58 : 31;
      const distanceSq = dx*dx + dy*dy + dz*dz;
      if (!(distanceSq < radius * radius)) continue;
      const score = distanceSq / (boss ? 4 : 1);
      if (score >= best) continue;
      best = score;
      chosen = {id:p[4], type:p[7], boss, radius, dx, dz, distance:Math.sqrt(distanceSq)};
    }
    if (!chosen) return;
    const {id, type, boss, radius, dx, dz, distance} = chosen;
    nextCall = now + 690 + Math.random() * 610 + distance * 18;
    recent.set(id, now + 2800 + Math.random() * 2300);
    try {
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = voice(ctx, families.get(type) || "groan");
      source.playbackRate.value = (boss ? .78 : 1) * (.89 + Math.random() * .22);
      gain.gain.value = (boss ? .46 : .34) * (1 - distance / radius) / (1 + distance * .075);
      const stereo = ctx.createStereoPanner?.();
      source.connect(gain);
      if (stereo) {
        const yaw = camera.rotation?.y || 0;
        stereo.pan.value = .88 * (dx*Math.cos(yaw) - dz*Math.sin(yaw)) / Math.max(1, Math.hypot(dx,dz));
        gain.connect(stereo).connect(ctx.destination);
      } else gain.connect(ctx.destination);
      source.onended = () => {
        calling.delete(source);
        source.disconnect(); gain.disconnect(); stereo?.disconnect();
      };
      source.start(ctx.currentTime, 0, source.buffer.duration);
      calling.add(source);
    } catch {
      // 音频设备被浏览器收回时，不中断渲染循环。
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    for (const source of active.values()) source.stop();
    active.clear();
    for (const source of calling) source.stop();
    calling.clear();
    recent.clear();
    nextCall = 0;
  });
  window.__campusActionAudio = {
    getContext, preload, load, play,
    get buffer() { return buffer; },
    get context() { return context; }
  };
})();
