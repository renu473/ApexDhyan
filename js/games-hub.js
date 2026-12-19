const GAMES=[['rings','Number Rings','🎯','Tap 1→40 on spinning rings.','number-rings',()=>{const b=FF.get('rings_best',{}),k=Object.keys(b);return k.length?'Best: '+Math.min(...k.map(x=>b[x])).toFixed(1)+'s':''}],
['memory','Memory Sequence','🧩','Repeat the glowing pattern.','memory-sequence'],['reaction','Reaction Test','⚡','Click the instant it turns green.','reaction-test'],
['math','Quick Math','➗','Solve fast before time runs out.','quick-math'],['color','Color Challenge','🎨','Name the ink, not the word.','color-challenge'],['gold','Find the Gold','🪙','Follow the coin through the shuffle.','find-the-gold']];
const xp=FF.get('xp',0),lv=Math.floor(xp/100)+1;
document.getElementById('lvl').textContent='Level '+lv;document.getElementById('xp').textContent=xp+' XP';document.getElementById('xbar').style.width=xp%100+'%';
const d=GAMES[Math.floor(Date.now()/864e5)%GAMES.length];
document.getElementById('daily').innerHTML=`<div><small>🔥 Daily challenge</small><h3>${d[2]} ${d[1]}</h3></div><a class="btn" href="games/${d[4]}.html">Play today's challenge</a>`;
document.getElementById('cards').innerHTML=GAMES.map(g=>{const b=g[5]?g[5]():(FF.get('best_'+g[0],null)||{}).t||'';
 const C={rings:'#ff4d6d',memory:'#a06bff',reaction:'#ffc247',math:'#27d3c3',color:'#4d8dff',gold:'#ff9f43'};
 return `<a class="card gcard gc tilt" style="--c:${C[g[0]]}" href="games/${g[4]}.html"><div class="ico">${g[2]}</div><h3>${g[1]}</h3><p>${g[3]}</p><small>${b||'No record yet'}</small></a>`}).join('');
document.querySelectorAll('.tilt').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`};c.onmouseleave=()=>c.style.transform=''});

(function(){const ses=FF.get('sessions',[]),tk=FF.get('tasks',[]),lg=FF.get('game_log',[]),rb=FF.get('best_reaction',null);
const A=[['⏱️','First Focus','1 session complete',ses.length>=1],['⏳','Deep Worker','100 min total focus',ses.reduce((a,s)=>a+s.min,0)>=100],['✅','Task Starter','1 task done',tk.some(t=>t.done)],['📋','Organiser','10 tasks done',tk.filter(t=>t.done).length>=10],['⭐','Level 2','Earn 100 XP',xp>=100],['🎮','Gamer','10 games played',lg.length>=10],['🧠','All-rounder','Play 5 different games',new Set(lg.map(x=>x.game)).size>=5],['⚡','Lightning','Reaction under 250ms',!!rb&&rb.v<250]];
document.getElementById('badges').innerHTML=A.map(a=>`<div class="bdg ${a[3]?'on':''}"><span>${a[0]}</span><b style="font-size:1rem;-webkit-text-fill-color:initial;background:none">${a[1]}</b><small>${a[2]}</small></div>`).join('');
const hg=document.getElementById('hg');hg.innerHTML=GAMES.map(g=>`<option value="${g[0]}">${g[1]}</option>`).join('');
function hc(){const r=lg.filter(x=>x.game==hg.value).slice(-10),mx=Math.max(1,...r.map(x=>x.score));document.getElementById('hc').innerHTML=r.map(x=>`<div data-tip="${x.date}: ${x.score}"><i style="height:${x.score/mx*120}px"></i></div>`).join('')||'<small>Abhi koi score nahi. Pehle game khelo!</small>'}
hg.onchange=hc;hc()})();
