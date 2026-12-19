const $=id=>document.getElementById(id);
let focus=true,total=25*60,left=total,iv=null,end=0,src=null;
const val=(id,d,mx)=>{let v=parseInt($(id).value);if(!v||v<1)v=d;if(v>mx)v=mx;$(id).value=v;return v};
const dur=()=>(focus?val('fm',25,120):val('bm',5,60))*60;
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function draw(){$('time').textContent=fmt(left);$('mode').textContent=focus?'Focus':'Break';$('ring').style.setProperty('--p',(1-left/total)*360+'deg');document.title=fmt(left)+' · Apexdhyan'}
function tasksSel(){const o=FF.get('tasks',[]).filter(t=>!t.done),cur=FF.get('focus_task','');$('tsel').innerHTML='<option value="">Task chuno (optional)</option>'+o.map(t=>`<option value="${t.id}" ${t.id==cur?'selected':''}>${t.title.replace(/</g,'&lt;')}</option>`).join('')}
$('tsel').onchange=()=>FF.set('focus_task',$('tsel').value);
function hist(){const all=FF.get('sessions',[]),t=all.filter(s=>s.date==FF.today());$('tot').textContent=t.reduce((a,s)=>a+s.min,0)+'m';
 $('hist').innerHTML=all.slice(-8).reverse().map(s=>`<li><span class="t">${s.date}${s.task?' · '+s.task.replace(/</g,'&lt;'):''}</span>${s.min} min</li>`).join('')||'<li>No sessions yet</li>'}
function syncAmb(){try{src&&src.stop()}catch(e){}src=null;const t=$('amb').value;if(!t||!iv||!focus)return;const c=FF.ctx(),n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;d[i]=t=='rain'?w:(l=(l+.02*w)/1.02)*3.5}
 src=c.createBufferSource();src.buffer=b;src.loop=true;const f=c.createBiquadFilter();f.type=t=='rain'?'highpass':'lowpass';f.frequency.value=t=='rain'?1200:600;const g=c.createGain();g.gain.value=t=='rain'?.12:.5;src.connect(f);f.connect(g);g.connect(c.destination);src.start()}
$('amb').onchange=syncAmb;
function notify(m){if('Notification' in window&&Notification.permission=='granted')new Notification('Apexdhyan',{body:m})}
function next(done){if(focus&&done){const id=+$('tsel').value,all=FF.get('sessions',[]),tk=FF.get('tasks',[]),t=tk.find(x=>x.id==id),m=+$('fm').value;
  all.push({date:FF.today(),min:m,task:t?t.title:''});FF.set('sessions',all);if(t){t.focusMin=(t.focusMin||0)+m;FF.set('tasks',tk)}
  FF.addXP(10);FF.confetti();FF.toast('Session saved +10 XP')}
 focus=!focus;total=left=dur();draw();hist();tasksSel()}
function stop(){clearInterval(iv);iv=null;$('go').textContent='Start';syncAmb()}
function tick(){left=Math.max(0,Math.round((end-Date.now())/1000));draw();if(left<=0){stop();if($('snd').checked)FF.beep(660,.5);notify(focus?'Focus session complete! Break lo.':'Break khatam, wapas focus karo.');next(true)}}
function toggle(){if(iv)return stop();if('Notification' in window&&Notification.permission=='default')Notification.requestPermission();
 if(left<=0)left=total;end=Date.now()+left*1000;iv=setInterval(tick,500);$('go').textContent='Pause';syncAmb()}
function reset(){stop();total=left=dur();draw()}
$('go').onclick=toggle;$('reset').onclick=reset;$('skip').onclick=()=>{stop();next(false)};
$('zen').onclick=()=>document.body.classList.toggle('zen');
['fm','bm'].forEach(i=>$(i).onchange=()=>{if(!iv){total=left=dur();draw()}else val(i,25,120)});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();
 if(e.code=='Space'){e.preventDefault();toggle()}else if(k=='r')reset();else if(k=='z')document.body.classList.toggle('zen');else if(e.key=='Escape')document.body.classList.remove('zen')});
total=left=dur();draw();hist();tasksSel();
