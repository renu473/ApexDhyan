const box=G.$('box');let st='idle',t,t0,times=[];
function start(){times=[];G.$('hud').textContent='Average: –';round()}
function round(){st='wait';box.className='box wait';box.textContent='Wait for green…';t=setTimeout(()=>{st='go';box.className='box go';box.textContent='CLICK!';t0=performance.now()},1000+Math.random()*2500)}
box.onclick=()=>{if(st=='go'){const r=Math.round(performance.now()-t0);times.push(r);st='pause';box.className='box';box.textContent=r+' ms';
  G.$('hud').textContent='Average: '+Math.round(times.reduce((a,b)=>a+b)/times.length)+' ms ('+times.length+'/5)';
  if(times.length==5){const a=Math.round(times.reduce((x,y)=>x+y)/5);st='idle';G.finish('reaction',{text:`Average reaction: ${a} ms`,score:a,higher:false,xp:20})}else setTimeout(round,1000)}
 else if(st=='wait'){clearTimeout(t);st='pause';box.className='box early';box.textContent='Too early! 😅';setTimeout(round,1100)}};
