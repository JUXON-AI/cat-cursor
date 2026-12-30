// Exercise the shipped library with synthetic event targets, without launching a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {setMaxListeners} = require('node:events');
class Surface extends EventTarget {
  constructor(){super(); this.style={}; this.attrs=new Set(); this.children=new Set()}
  append(node){this.children.add(node); node.remove=()=>this.children.delete(node)}
  setAttribute(name){this.attrs.add(name)}
  removeAttribute(name){this.attrs.delete(name)}
  getContext(){return canvas}
}
function fire(target,name,props={}) {
  const event=Object.assign(new Event(name,{cancelable:true}),props);
  target.dispatchEvent(event);
  return event;
}
const canvas = new Proxy({globalAlpha:1,getTransform(){return {a:1,b:0}}},{get:(obj,key)=>obj[key]??(()=>{})});
const read=fs.readFileSync(path.join(__dirname,'..','cat-cursor.js'),'utf8');
for(const mode of ['home','play']){
  const jobs=new Map(),screen=new Surface(),doc=new Surface(),root=new Surface();
  doc.body=new Surface();doc.head=new Surface();doc.documentElement=root;
  doc.defaultView=screen;doc.currentScript={dataset:{mode,sound:'false'}};
  doc.createElement=()=>new Surface();doc.querySelector=()=>null;
  screen.document=doc;
  let index=0,now=1000;
  class Abort extends AbortController {constructor(){super();setMaxListeners(30,this.signal);}}
  const env = {
    window:screen, document:doc, innerWidth:1366,innerHeight:768,devicePixelRatio:1,
    matchMedia:()=>new Surface(),AbortController:Abort, clearTimeout,setTimeout,
    performance:{now:()=>now},structuredClone,
    requestAnimationFrame:cb=>{jobs.set(++index,cb);return index},
    cancelAnimationFrame:id=>jobs.delete(id)
  };
  vm.runInNewContext(read,env);
  const api=screen.CatCursor;
  const move=()=>fire(screen,'pointermove',{pointerType:'mouse',clientX:560,clientY:370});
  function loop(n) {
    for(let i=0;i<n;i++){
      assert.equal(jobs.size,1);
      const f=jobs.values().next().value;jobs.clear();
      f(now+=1000/60);
    }
  }
  assert.equal(doc.body.children.size,1);
  assert.equal(doc.head.children.size,1);
  move();loop(25);
  for(let i=0;i<5;i++){
    api.pause();move();
    assert.equal(jobs.size,0);
    assert.equal(root.attrs.size,0);
    api.resume();move();loop(10);
    assert(root.attrs.has('data-cat-pointer'));
  }
  api.setCoat('orange');api.setScale(2);api.setLoading(true);loop(75);
  assert.equal(api.state,'loading');
  api.setLoading(false);loop(18);
  assert(!fire(screen,'contextmenu').defaultPrevented);
  assert(!fire(screen,'mousedown',{button:1}).defaultPrevented);
  fire(screen,'pointerdown',{button:1,clientX:560,clientY:370,pointerType:'mouse'});loop(9);
  assert.equal(api.state,'pawBoth');
  fire(root,'pointerleave',{pointerType:'mouse'});
  assert.equal(jobs.size,0);
  move();loop(5);api.destroy();api.destroy();move();
  assert.equal(jobs.size,0);
  assert.equal(root.attrs.size,0);
  assert.equal(doc.body.children.size,0);
  assert.equal(doc.head.children.size,0);
  console.log(mode, 'lifecycle, host events, animation and cleanup OK');
}
