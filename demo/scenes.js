const stage = document.querySelector('canvas');
const g = stage.getContext('2d', {alpha:false,willReadFrequently:true});
const {CatRig: rig, CatClips: motion, CatController} = engine;
const fps = 30, ink = '#202528', red = '#d83b28', muted = '#666964';
const pets = [
  ['black','黑猫','呼噜转圈','喵喵叫'], ['orange','橘猫','呼噜转圈','喵喵叫'],
  ['dog','棕狗','摇尾转圈','汪汪叫'], ['pug','巴哥犬','摇尾转圈','汪汪叫'],
  ['dachshund','腊肠犬','摇尾转圈','汪汪叫'], ['hamster','金仓鼠','洗脸','吱吱叫'],
  ['rabbit','灰兔','开心跳跃','跺脚']
];
const scenes = [
  ['idle','待机','鼠标停下，观察呼吸和摆尾',4],
  ['walk','走路','慢慢移动鼠标',3],
  ['run','跑步','加快鼠标移动速度',3],
  ['pawLeft','拍左爪','单击鼠标左键',2.5],
  ['pawRight','拍右爪','单击鼠标右键',2.5],
  ['pawBoth','双爪扑击','按下鼠标中键',2.5],
  ['stretch','伸爪抓取','按住左键拖动文件',3.5],
  ['roll','翻滚','滚动鼠标滚轮',3],
  ['purr360','招牌动作','轻轻来回移动鼠标',4],
  ['spinFall','转晕摔倒','快速大幅往返移动鼠标',4.5],
  ['meow','叫唤与跺脚','右键托盘头像，选择「演示动作」中的叫声或跺脚（静音）',3],
  ['loading','加载','托盘右键菜单  /  演示动作  /  加载',3.5],
  ['sit','坐下','把鼠标停在原地',4],
  ['lieDown','趴下','继续保持静止',3],
  ['sleep','睡觉','让它们再睡一会儿',4],
  ['wake','醒来','重新移动鼠标',3.5]
];
if (motion.names.length !== scenes.length || motion.names.some(k=>!scenes.some(s=>s[0]===k))) {
  throw Error('The clip list changed. Update the storyboard.');
}
const shots = {cover:80,chase:170,drag:284};
const intro = 4, chase = 8;
let end = intro + chase;
for (const [id,,,seconds] of scenes) {
  shots[id] = Math.round((end + (id.startsWith('paw') ? .39 : seconds * .44)) * fps);
  end += seconds;
}
const timeline = {fps,frames:(end+3)*fps,shots:{...shots,final:(end+1)*fps}};
const tau = Math.PI * 2;
const clamp = x => Math.min(1,Math.max(0,x));
const ease = x => {x=clamp(x);return x*x*(3-2*x)};
function text(str,x,y,size,color=ink,weight=700,align='left') {
  g.fillStyle=color;
  g.font=weight+' '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';
  g.textAlign=align;
  g.textBaseline='middle';
  g.fillText(str,x,y);
}
function oval(x,y,rx,ry,color) {
  g.fillStyle=color;
  g.beginPath();
  g.ellipse(x,y,rx,ry,0,0,tau);
  g.fill();
}
function round(x,y,w,h,r,color) {
  g.fillStyle=color;
  g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
}
function laser(x,y,s=1) {
  g.save();g.translate(x,y);g.rotate(-.29);g.scale(s,s*.57);
  const glow=g.createRadialGradient(0,0,0,0,0,30);
  for (const [at,c] of [[0,'#fff9ed'],[.09,'#ffd6bd'],[.25,'#ff1810'],[.47,'#fa1b1099'],[1,'#ff2f0a00']]) glow.addColorStop(at,c);
  oval(0,0,30,30,glow);g.restore();
}
function selectPet(i) {
  rig.coat=pets[i][0];
  motion.animal=rig.animal;
  return rig.ANIMALS[rig.animal].scale;
}
function drawPet(i,id,phase,angle,x,y,scale) {
  const ratio=selectPet(i);
  const pose=motion.clips[id].pose(phase,angle);
  pose.root.yaw+=angle;
  rig.draw(g,pose,{x,y,scale:scale*ratio});
}
const paper=document.createElement('canvas');
paper.width=1920;paper.height=1080;
const bg=paper.getContext('2d');
bg.fillStyle='#f7f5ed';bg.fillRect(0,0,1920,1080);
bg.fillStyle='#dad8cc';
for(let x=0;x<1920;x+=40)for(let y=0;y<1080;y+=40){
  bg.beginPath();bg.arc(x,y,1.3,0,tau);bg.fill();
}
function marker(x,y) {
  g.save();g.translate(x,y);g.rotate(-.19);
  for (const [cx,cy] of [[-16,0],[-6,-10],[7,-10],[17,0]]) oval(cx,cy,4.8,6.2,red);
  oval(0,9,13,8.7,red);g.restore();
}
function masthead(title,tip,number,progress) {
  marker(111,76);text('CAT CURSOR',150,76,32,ink,800);
  text('WINDOWS   /   鼠标皮肤',410,77,23,muted,600);
  if(number) {
    text(String(number).padStart(2,'0'),1685,76,36,red,800);
    text('/  16',1748,77,27,muted);
    for(let j=0;j<16;j++) {
      const x=890+j*46;
      round(x,73,37,6,3,j+1<number?red:'#d6d5ca');
      if(j+1===number && progress>.01)round(x,73,37*progress,6,3,red);
    }
  } else text('DEMO   /   追光演示',1820,76,26,red,700,'right');
  text(title,92,175,74);
  text(tip,1820,177,35,ink,500,'right');
  round(96,244,1728,2,1,'#cfcec1');
}
function cover(t) {
  marker(185,283);text('CAT CURSOR',230,283,44);
  text('黑猫追光',150,474,160,ink,800);
  text('Windows 鼠标皮肤',160,644,61,red,700);
  text('7 款皮肤   /   16 组动作',164,762,40,muted,500);
  const p=ease(t/1.65)-ease((t-2.7)/1.3);
  const x=1010+323*p, y=880-53*Math.sin(p*Math.PI);
  const beat=(t-1.56)/motion.clips.pawRight.duration;
  const hit=beat>=0 && beat<1;
  laser(x,y,2.8);
  drawPet(0,hit?'pawRight':'idle',hit?beat:t/4,-.68+.51*p,1420,755,7.1);
}
function outro(t) {
  marker(816,100);text('CAT CURSOR',855,100,35);
  text('选一款鼠标皮肤',960,243,112,ink,800,'center');
  text('右键单击托盘头像，随时切换',960,390,40,muted,500,'center');
  const p=clamp(t/3.6);
  const lx=90+1740*p,ly=825-57*Math.sin(p*tau);
  g.save();g.strokeStyle='#de7c615e';g.lineWidth=4;g.setLineDash([5,14]);g.lineCap='round';g.beginPath();
  for(let i=0;i<=p*220;i++)g.lineTo(90+1740*i/220,825-57*Math.sin(i/220*tau));
  g.stroke();g.restore();
  for(let i=0;i<pets.length;i++) {
    const x=201+i*253;
    drawPet(i,'idle',(t/4+i/7)%1,(lx-x)*.00046,x,701+9*Math.sin(i*2),2.43);
    text(pets[i][1],x,951,31,ink,700,'center');
  }
  laser(lx,ly,2.2);
}
const layer=document.createElement('canvas');
layer.width=stage.width;layer.height=stage.height;
const cat=layer.getContext('2d',{willReadFrequently:true});
const trace=[];
selectPet(0);
const follower=CatController.create({x:352,y:722,scale:3.2});
follower.setBounds(1920,1080);
for(let i=0;i<chase*fps;i++){
  const t=i/fps,ms=t*1000;
  const px=t<3.6?352+1165*ease(t/3.6):1517-1095*ease((t-4.3)/2.65);
  const py=715+83*Math.sin(t*1.7);
  follower.pointerMove(px,py,ms);
  if(i===120)follower.press('left',px,py,ms);
  if(i===130)follower.grab({height:2,dy:0});
  if(i===208)follower.drop();
  trace.push({px,py,pet:follower.update(1/fps,ms)});
}
function follow(t) {
  const n=Math.min(trace.length-1,Math.round(t*fps));
  const {px,py,pet}=trace[n];
  const drag=n>=130&&n<208;
  masthead(t<4?'跟着红点跑':'拖动文件','黑猫皮肤    /    '+(t<4?'移动鼠标':'按住左键拖动，再松开'));
  const item=n<130?trace[130]:drag?trace[n]:trace[208];
  const x=item.px,y=item.py+40;
  g.save();g.translate(x,y);g.rotate(drag?-.11:0);
  round(-66,-40,132,147,13,'#cbcabc');round(-66,-46,132,147,13,'#fff');
  round(-40,-19,79,7,3,'#333839');round(-40,0,52,7,3,'#333839');
  text('TXT',0,62,28,red,800,'center');g.restore();
  text('note.txt',x,y+144,26,muted,500,'center');
  selectPet(0);
  laser(px,py,1.6);
  cat.clearRect(0,0,layer.width,layer.height);
  rig.draw(cat,pet.pose,{x:pet.x,y:pet.y,scale:pet.scale});
  const spot=cat.getImageData(px-8,py-4,16,8);
  if(spot.data.every((v,i)=>i%4!==3||v>=235)){
    const fade=cat.createRadialGradient(px,py,0,px,py,32);
    fade.addColorStop(0,'rgba(0,0,0,.88)');
    fade.addColorStop(.5,'rgba(0,0,0,.48)');
    fade.addColorStop(1,'transparent');
    cat.save();
    cat.globalCompositeOperation='destination-out';
    cat.fillStyle=fade;
    cat.fillRect(px-32,py-32,64,64);
    cat.restore();
  }
  g.drawImage(layer,0,0);
}
function gallery(index,t) {
  const [id,title,tip,duration]=scenes[index];
  masthead(title,tip,index+1,t/duration);
  const clip=motion.clips[id];
  for(let i=0;i<7;i++){
    const x=i<4?306+436*i:524+436*(i-4);
    const y=i<4?533:907;
    const scale=2.26;
    let angle=(960-x)*.00058,dx=0;
    let phase=clip.loop?(t/clip.duration)%1:clamp((t-.22)/clip.duration);
    if(id==='purr360'||id==='spinFall'||id==='lieDown'||id==='wake')phase=clamp((t-.12)/(duration-.3));
    if(id==='walk'||id==='run'){
      angle=i<4?1.12:-1.12;
      dx=(i<4?1:-1)*(t/duration-.5)*(id==='walk'?108:177);
      laser(x+dx+(i<4?102:-102),y+37,.94);
    }else if(id.startsWith('paw')){
      angle=0;
      const beat=t%1.22;
      phase=clamp((beat-.16)/(clip.duration*1.35));
      const tx=x+(id==='pawLeft'?12:id==='pawRight'?-12:0),ty=y+35;
      if(phase>=.4&&phase<1) {
        g.lineWidth=3;g.strokeStyle='rgba(216,59,40,'+(1-phase)+')';
        g.beginPath();g.ellipse(tx,ty,phase*83,phase*26,0,0,tau);g.stroke();
      }
      laser(tx,ty,1.1);
    }else if(id==='meow')phase=clamp((t%1.5-.12)/clip.duration);
    else if(id==='roll')angle=.7;
    else if(id==='stretch')angle=0;
    else if(id==='sleep'||id==='lieDown'||id==='wake')angle=(i%2?1:-1)*.64;
    drawPet(i,id,phase,angle,x+dx,y,scale);
    const desc=id==='purr360'?pets[i][2]:id==='meow'?pets[i][3]:'';
    const name=pets[i][1];
    if(desc){
      text(name,x-11,y+82,27,ink,700,'right');text(desc,x+11,y+82,27,red,600);
    }else text(name,x,y+84,30,ink,700,'center');
  }
}
function paint(i,proof=false) {
  const time=i/fps;
  g.drawImage(paper,0,0);
  if(time<intro)cover(time);
  else if(time<intro+chase)follow(time-intro);
  else if(time>=end)outro(time-end);
  else{
    let t=time-intro-chase;
    for(let j=0;j<scenes.length;j++){
      if(t<scenes[j][3]){gallery(j,t);break;}
      t-=scenes[j][3];
    }
  }
  round(0,1071,1920*i/(timeline.frames-1),9,0,red);
  return stage.toDataURL(proof?'image/png':'image/jpeg',.97).split(',')[1];
}
