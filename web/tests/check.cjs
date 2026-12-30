// Compare motion against baselines computed from the original public page scripts.
// To refresh only with matching, manually obtained originals, supply their directory.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const digest = value => createHash('sha256').update(value).digest('hex');
const original = process.argv[2];
const signatures = JSON.parse(read('src/reference/sources.json'));
const baseline = path.join(__dirname, 'motion.json');
const report = {};
const html=read('index.html');
const library=read('cat-cursor.js');
assert(!/(?:href|src)="https?:|@import |fetch\(|sendBeacon\(|new WebSocket\(/.test(html));
assert(!/<(?:link|script)\s+[^>]*\bsrc=/.test(html));
assert(!/buy\.polar|buymeacoffee|https:\/\/x\.com/.test(html));
assert(!html.includes('undefined.html'));
assert.equal(Object.keys(JSON.parse(read('src/assets/cat-sfx.json'))).length,14);

function engine(which) {
  if (original) {
    const file = fs.readFileSync(path.join(original, which+'.js'),'utf8');
    const url = which === 'home' ? 'https://www.catcursor.space/app.js' : 'https://cat-cursor-xi.vercel.app/app.js';
    assert.equal(digest(file), signatures[url], 'Reference mismatch');
    const end = file.indexOf(which === 'home' ? ';const pn=Ye=>' : ';const JV={');
    assert(end>0);
    const make = new Function('globalThis','module','require',file.slice(0,end)+';})();return globalThis;');
    return make({});
  }
  const body = which === 'embed' ? library : html;
  const start = body.indexOf('function makeEngine(', which === 'play' ? body.indexOf('const pn = (Ye)') : 0);
  const marker = 'return engine;\n  }';
  const end = body.indexOf(marker, start);
  assert(start>0 && end>start);
  return new Function(body.slice(start,end+marker.length)+';return makeEngine()')();
}
function hashStream() {
  const sha=createHash('sha256');
  return {
    add(v) {
      const encoded=JSON.stringify(v,(_,t) => {
        if(typeof t==='number') assert(Number.isFinite(t));
        return t;
      });
      sha.update(encoded);
    },
    finish(){return sha.digest('hex');}
  };
}
function recordedCanvas(log) {
  const stack=[];
  const methods={
    globalAlpha:1, getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),
    save(){stack.push(methods.globalAlpha);log.push(['save']);},
    restore(){methods.globalAlpha=stack.pop();log.push(['restore']);}
  };
  return new Proxy(methods,{
    get(target,key){return target[key] ??= (...args)=>log.push([key,...args])},
    set(target,key,value){ log.push([key,value]);target[key]=value;return true; }
  });
}
function collect(engine,mode) {
  const {CatClips,CatController,CatRig}=engine;
  assert.equal(CatClips.names.length,16);
  if (mode==='play') assert.equal(Object.keys(CatRig.COATS).length,7);
  const byClip = {}, calls=[], canvas=recordedCanvas(calls);
  let frameCount=0, drawCount=0;
  for (const name of CatClips.names) {
    const clip=CatClips.clips[name], skeletons=hashStream(), drawings=hashStream();
    for(const coat of ['black','orange']) {
      CatRig.coat=coat;
      for(let dir=0;dir<8;dir++) {
        const heading=dir*Math.PI/4;
        for(let i=0;i<clip.frames;i++) {
          const phase=i/(clip.frames-(clip.loop?0:1));
          const pose=clip.pose(phase,heading);
          pose.root.yaw+=heading;
          skeletons.add([pose,CatRig.solve(pose)]);
          frameCount++;
          if (i===Math.floor(clip.frames*0.42)) {
            calls.length=0;
            CatRig.draw(canvas,pose,{x:254,y:233,scale:dir===3 ? 3.5 : 1.16,view:[0,0,640,480],debug:dir===3});
            assert(calls.length>20);
            drawings.add(calls);
            drawCount++;
          }
        }
      }
    }
    byClip[name]={frames:clip.frames,seconds:clip.duration,poses:skeletons.finish(),draw:drawings.finish()};
  }
  const motion=hashStream(), states=new Set(), hits=[], voices=[];
  let frames=0;
  for (const hz of [60,120]) {
    const ctl=CatController.create({x:300,y:300,scale:mode==='home'?0.95:1.16});
    ctl.setBounds(1280,720);
    ctl.on('hit',e=>hits.push(e)); ctl.on('meow',e=>voices.push(e));
    const rate=hz/60;
    let now=0;
    function advance(n, move) {
      for(let i=0;i<n*rate;i++){
        now+=1000/hz;
        if (move) ctl.pointerMove(...move(i/rate),now);
        const frame=ctl.update(1/hz,now);
        motion.add(frame); states.add(frame.state); frames++;
      }
    }
    advance(1,()=>[300,300]);advance(370);
    advance(1,()=>[720,350]);advance(55);
    for(const side of ['left','right','both']){
      ctl.press(side,720,350,now);advance(43);
    }
    advance(60,i=>[720-i,350]);advance(40,i=>[660-i*9,350]);advance(40);
    ctl.scroll(0,240,now);advance(100);
    advance(72,i=>[300+Math.sin(i*Math.PI/12)*30,350]);advance(230);
    advance(48,i=>[300+Math.sin(i*Math.PI/6)*120,350]);advance(280);
    ctl.setLoading(true);advance(95);ctl.setLoading(false);advance(40);
    ctl.meow(1);advance(88);
    ctl.grab({height:24,dy:14});advance(55,i=>[420+i*1.6,325]);ctl.drop();advance(80);
    ctl.setBounds(390,844);ctl.setScale(1.3);advance(80,i=>[i*5,800-i*3]);
    ctl.scroll(0,-700,now);advance(70);
    ctl.setReducedMotion(true);advance(80,i=>[385-i*3,500-i]);ctl.pointerLeave();advance(40);
  }
  assert.deepEqual(hits.map(e=>e.side),['left','right','both','left','right','both']);
  assert(hits.every(e=>e.x===720&&e.y===350));
  assert.equal(voices.length,2);
  assert.deepEqual([...states].sort(),CatClips.names.slice().sort());
  return {byClip,frameCount,drawCount,frames,trajectory:motion.finish(),states:[...states],hits:hits.length};
}
for(const mode of ['home','play']) report[mode]=collect(engine(mode),mode);
if(original){
  fs.writeFileSync(baseline,JSON.stringify(report,null,2)+'\n');
  console.log('Recorded matching original snapshots.');
}else{
  const expected=JSON.parse(fs.readFileSync(baseline,'utf8'));
  assert.deepEqual(report,expected);
  assert.deepEqual(collect(engine('embed'),'embed'),expected.play);
  console.log('Matched reference homepage, playground and embedded motion.');
}
for(const [k,v] of Object.entries(report)) console.log(k,v.frameCount,'poses,',v.drawCount,'canvas samples,',v.frames,'motion frames,',v.states.length,'states');
