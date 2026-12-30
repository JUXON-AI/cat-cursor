// Standalone integration. All rig objects are private to the instance.
const script = document.currentScript;
const settings = script?.dataset || {};
let instance;

function effects(controller, rig, signal, initial) {
  let audio, master, enabled = initial, sleepEnd = 0;
  const buffers = new Map(), loops = new Map(), cooldown = new Map();
  const pitch = () => rig.coat === 'orange' ? 0.88 : 1.06;
  function unlock() {
    if (!enabled || document.hidden || !window.AudioContext) return;
    if (!audio) {
      audio = new AudioContext();
      master = audio.createGain();
      master.connect(audio.destination);
      for (const [name, raw] of Object.entries(catSounds)) {
        const data = Uint8Array.from(atob(raw), byte => byte.charCodeAt(0));
        audio.decodeAudioData(data.buffer).then(b => buffers.set(name, b)).catch(() => {});
      }
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }
  for (const event of ['pointerdown', 'pointerup', 'keydown', 'touchend']) {
    window.addEventListener(event, unlock, {capture: true, passive: true, signal});
  }
  function play(key, rate=1, loop, group=key, gap=0.04) {
    if (!enabled || document.hidden || audio?.state !== 'running' || !buffers.has(key)) return;
    const time = audio.currentTime;
    if (time - (cooldown.get(group) ?? -1) < gap) return;
    cooldown.set(group, time);
    const input = audio.createBufferSource(), gain = audio.createGain();
    input.buffer = buffers.get(key);
    input.playbackRate.value = rate;
    input.connect(gain).connect(master);
    if (loop) {
      input.loop = true;
      input.loopStart = 0.1;
      input.loopEnd = 0.1 + loop[0];
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(1, time + loop[1]);
      loops.set(key, () => {
        gain.gain.cancelScheduledValues(audio.currentTime);
        gain.gain.setTargetAtTime(0, audio.currentTime, loop[2] / 3);
        input.stop(audio.currentTime + 2 * loop[2]);
        loops.delete(key);
      });
    }
    input.start(0, loop ? 0.1 : 0);
  }
  controller.on('hit', ({side}) => play(side === 'both' ? 'pats' : 'pat', 0.92 + Math.random() * 0.16));
  controller.on('meow', ({loud}) => {
    const high = loud > 0.5;
    const index = 1 + Math.floor(Math.random() * (high ? 4 : 2));
    play((high ? 'meow' : 'mew') + index, pitch(), null, 'voice', high ? 0.7 : 0.35);
  });
  controller.on('state', ({state, prev}) => {
    if (state === 'sleep') sleepEnd = performance.now() + 14000;
    if (state === 'stretch') play('rub');
    if (state === 'spinFall') play('fall');
    else if (prev === 'stretch') play('drop');
  });
  const samples = { purr: [8.03263, 0.35, 0.6], roll: [0.46, 0.08, 0.12], sleep: [5.37363, 1.2, 1.6] };
  function update(state) {
    let name = state === 'purr360' ? 'purr' : state;
    if (!enabled || (name === 'sleep' && performance.now() > sleepEnd)) name = '';
    for (const [key, stop] of loops) if (key !== name) stop();
    if (samples[name] && !loops.has(name)) play(name, name === 'roll' ? 1 : pitch(), samples[name]);
  }
  signal.addEventListener('abort', () => { if (audio) audio.close().catch(() => {}); });
  return {update, toggle(next) {
    enabled = Boolean(next);
    if (master) master.gain.value = +enabled;
    if (!enabled) update('');
    else unlock();
  }};
}

function mount(options = {}) {
  instance?.destroy();
  const {CatController, CatRig} = makeEngine();
  const mode = options.mode === 'home' ? 'home' : 'play';
  const home = mode === 'home';
  const clampSize = n => Math.max(0.35, Math.min(3, Number(n) || (home ? 0.95 : 1.16)));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctl = CatController.create({x:innerWidth/2, y:innerHeight/2, scale:clampSize(options.scale), reducedMotion:reduced.matches});
  CatRig.coat = options.coat === 'orange' ? 'orange' : 'black';
  const lifecycle = new AbortController(), {signal} = lifecycle;
  const audio = effects(ctl, CatRig, signal, options.sound ?? !home);
  const root = document.documentElement;
  const style = document.createElement('style');
  style.textContent = 'html[data-cat-pointer],html[data-cat-pointer] * {cursor:none!important}';
  const layer = document.createElement('canvas');
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('data-cat-layer', '');
  layer.style.cssText = 'position:fixed;inset:0;display:block;width:100vw;height:100vh;max-width:none;max-height:none;pointer-events:none;z-index:2147483647;margin:0;padding:0;border:0;background:transparent';
  const ctx = layer.getContext('2d');
  const ripples = [];
  let frame = 0, last = 0, pointer = false, paused = false, detached = false, detach;
  let previous, dot = 0, alpha = 1;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    layer.width = Math.round(innerWidth * ratio);
    layer.height = Math.round(innerHeight * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctl.setBounds(innerWidth, innerHeight);
    previous = null;
  }
  function clear() {
    if (previous) ctx.clearRect(...previous);
    previous = null;
  }
  function draw(now) {
    frame = 0;
    if (paused || detached || document.hidden || !pointer) return;
    const dt = last ? Math.min(0.05, (now-last)/1000) : 0.016;
    last = now;
    const cat = ctl.update(dt, now);
    audio.update(cat.state);
    clear();
    const {x,y,scale,hotspot:h} = cat;
    const extent = scale * 180;
    let x0 = Math.min(x - extent, h.x - 12), x1 = Math.max(x + extent, h.x + 12);
    let y0 = Math.min(y - extent, h.y - 12), y1 = Math.max(y + extent, h.y + 12);
    if (home) {
      ctx.fillStyle = '#050505';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(h.x, h.y, 6.5, 0, 2*Math.PI); ctx.fill(); ctx.stroke();
      alpha += ((document.querySelector('a:hover') ? 0 : 1)-alpha)*(1-Math.exp(-dt/0.04));
    } else {
      const far = cat.away > (['spinFall','purr360'].includes(cat.state) ? 16 : 70);
      dot += (Number(far)-dot) * (1-Math.exp(-dt/(far ? 0.1 : 0.06)));
      if (dot > 0.02) for (const [r,a] of [[7.5,0.1],[6,0.18],[4.5,0.32]]) {
        ctx.fillStyle = 'rgba(60,60,58,' + a*dot + ')';
        ctx.beginPath(); ctx.arc(h.x,h.y,r,0,2*Math.PI); ctx.fill();
      }
      for (let i=ripples.length-1;i>=0;i--) {
        const ring = ripples[i], t = Math.max(0, (now - ring.time)/500);
        if (t >= 1) { ripples.splice(i,1); continue; }
        const radius = ring.size * (42-34*Math.pow(1-t,3));
        ctx.beginPath(); ctx.ellipse(ring.x,ring.y,radius,radius*Math.sin(CatRig.ELEVATION),0,0,2*Math.PI);
        ctx.fillStyle = 'rgba(0,0,0,'+0.07*(1-t)+')';ctx.fill();
        ctx.lineWidth = 3-2.5*t; ctx.strokeStyle = 'rgba(246,246,243,'+(1-t)+')';ctx.stroke();
        x0=Math.min(x0,ring.x-radius);x1=Math.max(x1,ring.x+radius);
        y0=Math.min(y0,ring.y-radius);y1=Math.max(y1,ring.y+radius);
      }
    }
    previous = [Math.floor(x0)-4,Math.floor(y0)-4,Math.ceil(x1-x0)+10,Math.ceil(y1-y0)+10];
    ctx.save();
    ctx.globalAlpha = alpha;
    CatRig.draw(ctx, cat.pose, {x,y,scale,view:[0,0,innerWidth,innerHeight]});
    ctx.restore();
    frame = requestAnimationFrame(draw);
  }
  function show(e) {
    if (paused || detached || document.hidden || e.pointerType === 'touch') return;
    if (!pointer) {
      pointer = true;
      root.setAttribute('data-cat-pointer','');
      if (!frame) frame = requestAnimationFrame(draw);
    }
  }
  function hide() {
    pointer = false;
    root.removeAttribute('data-cat-pointer');
    cancelAnimationFrame(frame);
    frame = last = dot = 0;
    ripples.length = 0;
    clear();
    audio.update('');
  }
  function attach() {
    detach = ctl.attach(window, {nativeButtons: options.nativeButtons !== false});
  }
  ctl.on('hit', ({x,y,side}) => {
    if (!home && !reduced.matches) ripples.push({x,y,time:performance.now(),size:clampSize(options.scale)*(side==='both'?1.4:1)});
  });
  document.head.append(style);
  document.body.append(layer);
  resize();
  for (const name of ['pointermove','pointerdown']) window.addEventListener(name,show,{signal,passive:true,capture:true});
  window.addEventListener('blur',hide,{signal});
  root.addEventListener('pointerleave',hide,{signal});
  document.addEventListener('visibilitychange',() => {if (document.hidden) hide();},{signal});
  window.addEventListener('resize',resize,{signal});
  reduced.addEventListener('change',() => ctl.setReducedMotion(reduced.matches),{signal});
  attach();
  instance = {
    get state() {return ctl.state;},
    setCoat(value) { if (['black','orange'].includes(value)) CatRig.coat = value; },
    setScale(value) {options.scale = clampSize(value);ctl.setScale(options.scale);},
    setLoading(value) {ctl.setLoading(Boolean(value));},
    setSound(value) {audio.toggle(value);},
    trigger(clip) {ctl.trigger(clip);},
    pause() {
      if (paused || detached) return;
      paused = true; hide(); detach(); ctl.pointerLeave();
    },
    resume() {
      if (!paused || detached) return;
      paused = false; attach();
    },
    destroy() {
      if (detached) return;
      this.pause(); detached=true; lifecycle.abort(); layer.remove(); style.remove();
    }
  };
  return instance;
}

function start() {
  const mode = settings.mode || 'play';
  const sound = settings.sound == null ? mode !== 'home' : settings.sound === 'true';
  window.CatCursor = mount({mode, sound, scale:settings.scale, coat:settings.coat, nativeButtons:settings.nativeButtons !== 'false'});
}
if (document.body) start();
else document.addEventListener('DOMContentLoaded', start, {once:true});
