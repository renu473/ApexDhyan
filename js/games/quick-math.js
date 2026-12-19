let score,left,ans,iv,on=false;const inp=G.$('ans');
function gen(){const d=+G.$('diff').value,m=[10,25,60][d];let a=G.rnd(m)+1,b=G.rnd(m)+1,o=['+','-','×'][G.rnd(d?3:2)];
 if(o=='-'&&b>a)[a,b]=[b,a];if(o=='×'){a=G.rnd(d?12:9)+2;b=G.rnd(d?12:9)+2}ans=o=='+'?a+b:o=='-'?a-b:a*b;G.$('q').textContent=`${a} ${o} ${b} = ?`}
function hud(){G.$('hud').textContent=`Time: ${left}s · Score: ${score}`}
function start(){score=0;left=30;on=true;inp.value='';inp.disabled=false;inp.focus();gen();hud();clearInterval(iv);
 iv=setInterval(()=>{left--;hud();if(left<=0){clearInterval(iv);on=false;inp.disabled=true;G.finish('math',{text:`You solved ${score} questions`,score,xp:score*2})}},1000)}
inp.onkeydown=e=>{if(e.key!='Enter'||!on||inp.value==='')return;const ok=+inp.value==ans;
 G.$('q').classList.remove('ok','bad');void G.$('q').offsetWidth;G.$('q').classList.add(ok?'ok':'bad');if(ok)score++;inp.value='';gen();hud()};
