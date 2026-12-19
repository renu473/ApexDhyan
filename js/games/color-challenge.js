const C=[['RED','#ff4d6d'],['BLUE','#4d8dff'],['GREEN','#2ed573'],['YELLOW','#ffc247']];let score,left,ink,iv,on=false;
G.$('opts').innerHTML=C.map((c,i)=>`<button class="btn ghost opt" data-i="${i}">${c[0]}</button>`).join('');
function show(){const w=G.rnd(4);ink=(w+1+G.rnd(3))%4;const el=G.$('word');el.textContent=C[w][0];el.style.color=C[ink][1];el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function hud(){G.$('hud').textContent=`Time: ${left}s · Score: ${score}`}
function start(){score=0;left=[40,30,20][G.$('diff').value];on=true;show();hud();clearInterval(iv);
 iv=setInterval(()=>{left--;hud();if(left<=0){clearInterval(iv);on=false;G.finish('color',{text:`Correct answers: ${score}`,score,xp:score*2})}},1000)}
G.$('opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||!on)return;if(+b.dataset.i==ink){score++}else{score=Math.max(0,score-1);b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),300)}show();hud()};
