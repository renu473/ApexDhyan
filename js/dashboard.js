const $=id=>document.getElementById(id),tasks=FF.get('tasks',[]),ses=FF.get('sessions',[]),T=FF.today();
const dk=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
const mins=d=>ses.filter(s=>s.date==d).reduce((a,s)=>a+s.min,0),done=d=>tasks.filter(t=>t.doneAt==d).length;
const fm=mins(T),dn=done(T);
FF.count($('sFocus'),fm,'m');FF.count($('sDone'),dn);FF.count($('sScore'),Math.min(100,fm*2+dn*10));
let st=0;for(let i=0;i<365;i++){const d=dk(i);if(mins(d)||done(d))st++;else if(i>0)break;else continue}
FF.count($('sStreak'),st);const open=tasks.filter(t=>!t.done);
$('dayBar').style.width=(tasks.length?(tasks.length-open.length)/tasks.length*100:0)+'%';
$('upcoming').innerHTML=open.sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')).slice(0,5).map(t=>`<li><span class="t">${t.title.replace(/</g,'&lt;')}</span><small style="${t.due&&t.due<T?'color:var(--bad)':''}">${t.due||''}</small></li>`).join('')||'<li>Nothing pending 🎉</li>';
let goal=FF.get('goal',100);
function drawGoal(){$('goalBar').style.width=Math.min(100,fm/goal*100)+'%';$('goalTxt').textContent=`${fm} / ${goal} min`+(fm>=goal?' · 🎉 Goal complete!':'');$('goalIn').value=goal}
$('goalIn').onchange=e=>{goal=Math.max(5,+e.target.value||100);FF.set('goal',goal);drawGoal();FF.toast('Goal updated')};
drawGoal();if(fm>=goal&&FF.get('goal_cele','')!=T){FF.set('goal_cele',T);FF.confetti();FF.toast('Daily goal complete! 🎉')}
function chart(n){const days=[...Array(n)].map((_,i)=>dk(n-1-i)),mx=Math.max(30,...days.map(mins));
 $('chart').innerHTML=days.map(d=>{const m=mins(d);return `<div data-tip="${d}: ${m} min"><i style="height:${m/mx*120}px"></i>${n>7?'':new Date(d).toLocaleDateString('en',{weekday:'short'})}</div>`}).join('');
 $('r7').classList.toggle('ghost',n!=7);$('r30').classList.toggle('ghost',n!=30)}
$('r7').onclick=()=>chart(7);$('r30').onclick=()=>chart(30);chart(7);
$('heat').innerHTML=[...Array(105)].map((_,i)=>{const d=dk(104-i),v=mins(d)+done(d)*10,l=v>=60?3:v>=25?2:v>0?1:0;return `<i class="l${l}" data-tip="${d}: ${mins(d)} min, ${done(d)} tasks"></i>`}).join('');
