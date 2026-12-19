const W=110;let cups=[],slot=[],score,round,phase='idle',gold;
const wait=()=>[430,300,190][G.$('diff').value];
function place(){cups.forEach((c,i)=>c.style.transform=`translateX(${slot[i]*W}px)`)}
function hud(){G.$('hud').textContent=`Round ${round}/5 · Score: ${score}`}
function build(){const n=3+ +G.$('diff').value;G.$('cups').style.width=n*W+'px';
 G.$('cups').innerHTML=Array.from({length:n},(_,i)=>`<div class="cup"><span class="coin">🪙</span><div class="lid" data-i="${i}"></div></div>`).join('');
 cups=[...document.querySelectorAll('.cup')];slot=cups.map((_,i)=>i);place()}
async function start(){build();score=0;round=0;for(let r=1;r<=5;r++){round=r;hud();await play(r);if(phase=='quit')return}
 G.finish('gold',{text:`You found the gold ${score}/5 times`,score,xp:score*6})}
async function play(r){gold=G.rnd(cups.length);cups.forEach((c,i)=>c.querySelector('.coin').style.opacity=i==gold?1:0);
 const lid=cups[gold].querySelector('.lid');phase='show';lid.classList.add('up');await G.sleep(1100);lid.classList.remove('up');await G.sleep(500);
 phase='shuffle';for(let k=0;k<5+r*2;k++){const a=G.rnd(cups.length);let b=G.rnd(cups.length);if(b==a)b=(a+1)%cups.length;[slot[a],slot[b]]=[slot[b],slot[a]];place();await G.sleep(wait()+80)}
 phase='pick';G.$('hud').textContent+=' · Pick a cup!';await new Promise(res=>{window.picked=res})}
G.$('cups').onclick=async e=>{const l=e.target.closest('.lid');if(!l||phase!='pick')return;phase='reveal';const i=+l.dataset.i;cups[gold].querySelector('.lid').classList.add('up');
 cups.forEach(c=>c.querySelector('.coin').style.opacity=1);const ok=i==gold;if(ok)score++;l.classList.add(ok?'win':'shake');await G.sleep(1100);window.picked()};
