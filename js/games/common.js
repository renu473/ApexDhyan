/* Shared game helpers: result screen, best scores, XP, confetti */
const G={$:id=>document.getElementById(id),sleep:ms=>new Promise(r=>setTimeout(r,ms)),rnd:n=>Math.floor(Math.random()*n),
 confetti(){FF.confetti();return;for(let i=0;i<30;i++){const s=document.createElement('span');s.className='conf';s.textContent=['🎉','✨','⭐','🏆'][i%4];s.style.cssText=`left:${G.rnd(100)}vw;animation-delay:${i*40}ms`;document.body.append(s);setTimeout(()=>s.remove(),2500)}},
 finish(id,{text,score,higher=true,xp}){const k='best_'+id,b=FF.get(k,null),rec=!b||(higher?score>b.v:score<b.v);
  if(rec)FF.set(k,{v:score,t:text});FF.addXP(xp);const l=FF.get('game_log',[]);l.push({game:id,date:FF.today(),score});FF.set('game_log',l);
  G.$('rtxt').innerHTML=`${text}<br><b>+${xp} XP</b>${rec?'<br>🏆 New personal best!':''}`;G.$('res').hidden=false;FF.beep(rec?880:520,.3);if(rec)G.confetti()}};
addEventListener('DOMContentLoaded',()=>{G.$('start').onclick=()=>{G.$('res').hidden=true;start()};G.$('again').onclick=G.$('start').onclick});
