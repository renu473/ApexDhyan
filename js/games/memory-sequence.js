const pads=[...document.querySelectorAll('.pad')];let seq,pos,level,busy=true,on=false;
const spd=()=>[800,600,420][G.$('diff').value];
function flash(i,ms){pads[i].classList.add('lit');setTimeout(()=>pads[i].classList.remove('lit'),ms)}
function start(){seq=[];level=0;on=true;next()}
async function next(){level++;seq.push(G.rnd(4));pos=0;busy=true;G.$('hud').textContent='Level '+level+' · Watch…';await G.sleep(600);
 for(const s of seq){flash(s,spd()*.6);await G.sleep(spd())}busy=false;G.$('hud').textContent='Level '+level+' · Your turn!'}
pads.forEach(p=>p.onclick=()=>{if(!on||busy)return;const i=+p.dataset.i;flash(i,200);
 if(i!=seq[pos]){on=false;p.classList.add('bad');setTimeout(()=>p.classList.remove('bad'),400);G.finish('memory',{text:`You reached level ${level}`,score:level-1,xp:level*3});return}
 if(++pos==seq.length){busy=true;setTimeout(next,700)}});
