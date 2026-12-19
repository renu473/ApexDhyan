/* Number Rings: positions are computed in JS every frame so the hit target is always exactly where the number is drawn. */
const $=id=>document.getElementById(id),arena=$('arena');
const RINGS=[{r:.2,n:6,k:1},{r:.35,n:9,k:-1.3},{r:.5,n:12,k:1.7},{r:.65,n:13,k:-2.1}]; // radius (fraction of arena width), count, speed factor
const SPEED=[6,14,28]; // deg/sec per difficulty
let nodes=[],ang=[],cur,clicks,hits,score,t0,elapsed,state='idle',last;
function build(){
 arena.innerHTML='';nodes=[];ang=RINGS.map(()=>Math.random()*360);
 const nums=[...Array(40)].map((_,i)=>i+1).sort(()=>Math.random()-.5);let p=0;
 RINGS.forEach((R,ri)=>{const l=document.createElement('div');l.className='ringline';l.style.cssText=`left:50%;top:50%;width:${R.r*200}%;height:${R.r*200}%`;arena.append(l);
  for(let j=0;j<R.n;j++){const b=document.createElement('button');b.className='num';b.textContent=nums[p++];b.dataset.n=b.textContent;b.dataset.ring=ri;b.dataset.slot=j;
   b.onpointerdown=e=>{e.preventDefault();pick(b)};arena.append(b);nodes.push(b)}});
 place()}
function place(){const w=arena.clientWidth,s=w<420?.85:1;
 nodes.forEach(b=>{const R=RINGS[b.dataset.ring],a=(ang[b.dataset.ring]+b.dataset.slot*360/R.n)*Math.PI/180;
  b.style.left=w/2+Math.cos(a)*R.r*w*.5*s*(1/s)+'px';b.style.top=w/2+Math.sin(a)*R.r*w*.5+'px';b.style.width=b.style.height=Math.max(30,w*.078)+'px'})}
function loop(ts){if(state!='run')return;const dt=(ts-last)/1000;last=ts;
 const sp=SPEED[+$('diff').value];RINGS.forEach((R,i)=>ang[i]+=sp*R.k*dt);place();
 elapsed=(performance.now()-t0)/1000;$('clock').textContent=elapsed.toFixed(1)+'s';requestAnimationFrame(loop)}
function pick(b){if(state!='run'||b.classList.contains('ok'))return;clicks++;
 if(+b.dataset.n==cur){hits++;score+=10;b.classList.add('ok');cur++;if(cur>40)finish()}
 else{score=Math.max(0,score-5);b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),250)}
 $('next').textContent=Math.min(cur,40);$('score').textContent=score;$('acc').textContent=Math.round(hits/clicks*100)+'%'}
function start(){build();cur=1;clicks=hits=score=0;elapsed=0;$('next').textContent=1;$('score').textContent=0;$('acc').textContent='100%';$('res').hidden=true;
 state='run';t0=performance.now();last=t0;$('pause').disabled=false;$('pause').textContent='Pause';requestAnimationFrame(loop)}
function finish(){state='done';$('pause').disabled=true;const d=$('diff').value,b=FF.get('rings_best',{});
 const rec=!b[d]||elapsed<b[d];if(rec){b[d]=elapsed;FF.set('rings_best',b)}
 const xp=20+(+d)*10;FF.addXP(xp);const g=FF.get('game_log',[]);g.push({game:'rings',date:FF.today(),score,time:elapsed});FF.set('game_log',g);
 $('rtxt').textContent=`Time ${elapsed.toFixed(1)}s · Score ${score} · Accuracy ${Math.round(hits/clicks*100)}% · +${xp} XP${rec?' · New record! 🏆':''}`;$('res').hidden=false}
$('start').onclick=$('restart').onclick=$('again').onclick=start;
$('pause').onclick=()=>{if(state=='run'){state='pause';$('pause').textContent='Resume';elapsedHold=performance.now()}
 else if(state=='pause'){t0+=performance.now()-elapsedHold;state='run';last=performance.now();$('pause').textContent='Pause';requestAnimationFrame(loop)}};
let elapsedHold=0;$('diff').onchange=()=>{if(state=='run'||state=='pause')start()};
window.onresize=place;build();
