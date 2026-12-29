// 같은 곡을 원래 소리와 카페 소리로 견준다. 카페 소리는 확장(offscreen.js)의 「카페」 스피커와 「오후」 분위기를 옮긴 것
const $=q=>document.querySelector(q),halves=[...document.querySelectorAll('.half')];
const EN=document.documentElement.lang==='en',W=EN?['Listen','Stop','Copied']:['들어 보기','멈추기','복사했어요'],HERE=document.querySelector('link[rel=canonical]').href;
let ctx,raw,wet,bed,ready,on='',sleep;
const SRC={song:'snd/song.mp3?v=2',cafe:'snd/cafe.mp3'},load=n=>fetch(SRC[n]).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b));
// 방 울림(좌우 따로, 에너지 1)
function roomIR(){
  const fs=ctx.sampleRate,n=Math.floor(fs*1.1),buf=ctx.createBuffer(2,n,fs),gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
  for(let c=0;c<2;c++){
    const h=buf.getChannelData(c);let low=0;
    [[.0046,.5],[.0083,.36],[.0121,.28]].forEach(([t,g])=>h[Math.round((t+Math.random()*.0006)*fs)]+=g);
    for(let i=0;i<22;i++){const t=.007+.06*Math.random()**1.3;h[Math.round(t*fs)]+=(Math.random()<.5?-1:1)*.28*Math.exp(-t/.05)}
    for(let i=Math.round(.012*fs);i<n;i++){const t=i/fs,x=gauss();low+=(x-low)*.35;h[i]+=.05*(low*Math.exp(-6.9*t/.6)+(x-low)*.55*Math.exp(-6.9*t/.4))}
    const e=Math.sqrt(h.reduce((s,x)=>s+x*x,0));for(let i=0;i<n;i++)h[i]/=e;
  }
  return buf;
}
async function init(){
  const [song,cafe]=await Promise.all(['song','cafe'].map(load));
  const end=ctx.createDynamicsCompressor();end.threshold.value=-5;end.ratio.value=20;end.attack.value=.002;end.connect(ctx.destination);
  const bus=()=>{const g=ctx.createGain();g.gain.value=0;g.connect(end);return g};raw=bus();wet=bus();bed=bus();
  const mono=ctx.createGain(),hp=ctx.createBiquadFilter(),lp=ctx.createBiquadFilter(),pk=ctx.createBiquadFilter(),room=ctx.createConvolver(),far=ctx.createGain();
  mono.channelCount=1;mono.channelCountMode='explicit';hp.type='highpass';hp.frequency.value=110;lp.frequency.value=6500;pk.type='peaking';pk.frequency.value=2200;pk.gain.value=-3;far.gain.value=2;room.normalize=false;room.buffer=roomIR();
  mono.connect(hp).connect(lp).connect(pk).connect(wet);pk.connect(room).connect(far).connect(wet);
  [[.023,.2,-.7],[.047,.15,.7],[.083,.1,-.4]].forEach(([t,g,x])=>{const d=ctx.createDelay(.2),v=ctx.createGain(),p=ctx.createStereoPanner();d.delayTime.value=t;v.gain.value=g;p.pan.value=x;pk.connect(d).connect(v).connect(p).connect(wet)});
  // mp3 앞뒤의 빈칸이 고리에 들어오지 않게 안쪽만 돈다. song.mp3 는 35.878초, cafe.mp3 는 40초 고리 앞뒤로 .5초씩 더 있다
  const loop=(b,from,to,at,...out)=>{const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=from;s.loopEnd=to;out.forEach(o=>s.connect(o));s.start(0,at)};
  loop(song,.25,36.128,.5,raw,mono);loop(cafe,.25,40.25,.25,bed);
}
async function go(k){
  on=on===k?'':k;draw();clearTimeout(sleep);
  if(!ctx){ctx=new AudioContext();if(window.SILENT)ctx.setSinkId({type:'none'})}
  if(on)ctx.resume();
  try{await(ready??=init())}catch{ready=null;on='';draw();return}
  // 크기는 확장의 「보통」 비율. 두 소리가 같은 크기로 들리게 맞췄다
  for(const [g,v] of [[raw,on==='raw'&&1.3],[wet,on==='cafe'&&.68],[bed,on==='cafe'&&.85]])g.gain.setTargetAtTime(v||0,ctx.currentTime,.12);
  if(!on)sleep=setTimeout(()=>ctx.suspend(),900);
}
function draw(){halves.forEach(h=>{const o=h.dataset.go===on,b=h.querySelector('.play');h.classList.toggle('on',o);b.setAttribute('aria-pressed',o);b.querySelector('path').setAttribute('d',o?'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z':'M8 5v14l11-7z');b.lastElementChild.textContent=W[+o]})}
halves.forEach(h=>h.querySelector('.play').onclick=()=>go(h.dataset.go));
$('#copy').onclick=async e=>{const b=e.currentTarget.lastElementChild;try{await navigator.clipboard.writeText(HERE);b.textContent=W[2]}catch{b.textContent=HERE.slice(8,-1)}};
