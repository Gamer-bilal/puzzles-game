const $=q=>document.querySelector(q),KEY='blx-save';
const fresh=()=>({unlocked:1,stars:{},best:{},resume:null,sound:true,timer:true});
let S=fresh();try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const TIERS=['Easy','Normal','Medium','Hard','Expert'];let page=0,G=null,ac,deferred;
function beep(f,d=.09){if(!S.sound)return;ac??=new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function modal(html,btns){$('#msg').innerHTML=html;for(const[t,f]of btns){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{$('#box').close();f&&f()};$('#msg').append(b)}$('#box').showModal()}
function go(id){document.querySelectorAll('main').forEach(m=>m.classList.toggle('on',m.id==id));if(id!='game')G=null;
 if(id=='home'){const d=Object.keys(S.stars);$('#sum').textContent=`${d.length}/100 completed (${d.length}%), ${d.reduce((a,k)=>a+S.stars[k],0)} stars`;$('#play').textContent=S.resume?'Resume level '+S.resume.level:'Play now'}
 if(id=='levels')levels()}
function levels(){$('#tier').textContent=TIERS[page];$('#prev').disabled=!page;$('#next').disabled=page==4;$('#grid').innerHTML='';
 for(let n=page*20+1;n<=page*20+20;n++){const b=document.createElement('button'),st=S.stars[n],N=sizeFor(n);b.disabled=n>S.unlocked;
  b.innerHTML=`Level ${n}<small>${N}×${N}</small><small>${st?'✅ '+'★'.repeat(st):n>S.unlocked?'🔒':'Open'}</small>`;b.onclick=()=>start(n);$('#grid').append(b)}}
function start(n){go('game');const r=S.resume?.level==n?S.resume:{level:n,placed:[],moves:0,time:0};S.resume=r;save();
 const img=document.createElement('canvas');img.width=img.height=900;drawArt(img,n);G={n,N:sizeFor(n),img,r,paused:false};layout()}
function layout(){const t=$('#table');t.innerHTML='';const W=t.clientWidth,H=t.clientHeight,wide=W>H;
 const B=Math.floor(wide?Math.min(H-40,W*.6):Math.min(W-40,H*.56)),N=G.N,s=B/N,bx=wide?14:(W-B-20)/2,by=14;
 const f=document.createElement('div');f.id='frame';f.style.cssText=`left:${bx}px;top:${by}px;width:${B}px;height:${B}px`;t.append(f);
 Object.assign(G,{s,ox:bx+10,oy:by+10});
 const area=wide?{x:B+50,y:8,w:W-B-60,h:H-16}:{x:8,y:B+48,w:W-16,h:H-B-56},r=rng(G.n*31+5),m=s*.3;
 G.pieces=[...Array(N*N).keys()].map(i=>makePiece(G.img,G.n,N,i,s));
 const order=G.pieces.map(p=>[r(),p]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),cols=Math.max(1,Math.ceil(Math.sqrt(N*N*area.w/area.h))),rows=Math.ceil(N*N/cols);
 order.forEach((p,k)=>{t.append(p.el);if(G.r.placed.includes(p.i))return seat(p);
  move(p,area.x+(k%cols)*Math.max(0,area.w-s-2*m)/Math.max(1,cols-1)-0,area.y+(k/cols|0)*Math.max(0,area.h-s-2*m)/Math.max(1,rows-1))});status()}
function move(p,x,y){p.x=x;p.y=y;p.el.style.left=x+'px';p.el.style.top=y+'px'}
function seat(p){p.done=true;p.el.classList.add('done');p.el.style.zIndex=1;move(p,G.ox+p.c*G.s-p.m,G.oy+p.r*G.s-p.m)}
function status(){const t=G.r.time;$('#info').textContent=`Level ${G.n} ${TIERS[(G.n-1)/20|0]}, moves ${G.r.moves}`+(S.timer?`, ${t/60|0}:${String(t%60).padStart(2,'0')}`:'')}
let drag,z=2;const T=$('#table');
const at=e=>{const b=T.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
T.onpointerdown=e=>{if(!G||G.paused||drag)return;const[x,y]=at(e);
 const p=G.pieces.filter(p=>!p.done&&p.el.getContext('2d').isPointInPath(p.path,(x-p.x)*p.d,(y-p.y)*p.d)).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0];
 if(!p)return;p.el.style.zIndex=++z;drag={p,dx:x-p.x,dy:y-p.y,id:e.pointerId};T.setPointerCapture(e.pointerId);beep(300,.04)};
T.onpointermove=e=>{if(drag?.id!=e.pointerId)return;const[x,y]=at(e);move(drag.p,x-drag.dx,y-drag.dy)};
T.onpointerup=T.onpointercancel=e=>{if(drag?.id!=e.pointerId)return;const p=drag.p;drag=null;if(!G)return;G.r.moves++;
 if(Math.hypot(p.x+p.m-G.ox-p.c*G.s,p.y+p.m-G.oy-p.r*G.s)<G.s*.3){seat(p);G.r.placed.push(p.i);beep(700)}
 status();save();if(G.r.placed.length==G.N**2)win()};
function win(){const{n,r}=G,q=r.moves/G.N**2,st=q<=1.3?3:q<=2?2:1;S.stars[n]=Math.max(st,S.stars[n]||0);S.best[n]=Math.min(r.time,S.best[n]??1e9);S.unlocked=Math.max(S.unlocked,Math.min(100,n+1));S.resume=null;save();G.paused=true;
 [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.2),i*130));
 modal(`<h2>Puzzle complete!</h2><div class="stars">${'★'.repeat(st)}</div><p>Best time: ${S.best[n]} s</p>`,[n<100?['Next level',()=>start(n+1)]:['Home',()=>go('home')],['Levels',()=>go('levels')]])}
function hint(){if(!G||G.paused)return;const p=G.pieces.find(p=>!p.done);if(!p)return;const h=document.createElement('div');h.id='ghost';h.style.cssText=`left:${G.ox+p.c*G.s}px;top:${G.oy+p.r*G.s}px;width:${G.s}px;height:${G.s}px`;T.append(h);p.el.style.zIndex=++z;p.el.animate([{transform:'scale(1.25)'},{transform:'none'}],{duration:500,iterations:3});setTimeout(()=>h.remove(),1500)}
function pause(){if(!G)return;G.paused=true;modal('<h2>Paused</h2>',[['Resume',()=>G.paused=false]])}
function restart(){if(!G)return;S.resume=null;start(G.n)}
function settings(){modal('<h2>Settings</h2>',[['Timer: '+(S.timer?'on':'off'),()=>{S.timer=!S.timer;save();settings()}],['Reset progress',()=>modal('<p>Erase all levels and stars?</p>',[['Erase',()=>{S=fresh();save();go('home')}],['Keep my progress']])],['Close']])}
const sndLabel=()=>$('#snd').textContent=S.sound?'🔊 Sound on':'🔇 Sound off';
$('#box').oncancel=e=>e.preventDefault();
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#snd').onclick=()=>{S.sound=!S.sound;save();sndLabel()};
$('#play').onclick=()=>start(S.resume?.level??S.unlocked);
$('#how').onclick=()=>modal('<h2>How to play</h2><p>Drag each piece onto the board. It snaps when it is in the right spot. Fewer moves earn more stars.<br>Keys: H hint, P pause, R restart.</p>',[['Got it']]);
$('#set').onclick=settings;$('#hint').onclick=hint;$('#pause').onclick=pause;$('#redo').onclick=restart;
$('#prev').onclick=()=>{page--;levels()};$('#next').onclick=()=>{page++;levels()};
$('#find').onchange=e=>{const n=+e.target.value;if(n>=1&&n<=100){page=(n-1)/20|0;levels();$('#grid').children[(n-1)%20].scrollIntoView({block:'center'});$('#grid').children[(n-1)%20].focus()}};
onkeydown=e=>{if(!G||$('#box').open||e.ctrlKey||e.metaKey)return;({h:hint,p:pause,r:restart})[e.key.toLowerCase()]?.()};
setInterval(()=>{if(G&&!G.paused&&!document.hidden){G.r.time++;status();save()}},1000);
let tm;onresize=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(G){drag=null;layout()}},200)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
$('#install').onclick=()=>deferred?deferred.prompt():modal('<p>Use your browser menu: Install app, or Add to Home Screen. This needs the hosted (https) version.</p>',[['OK']]);
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js');
sndLabel();drawArt($('#hero'),1);go('home');setTimeout(()=>$('#load').remove(),700);
