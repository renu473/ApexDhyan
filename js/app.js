/* Shared helpers: storage, theme, toast, navbar + footer */
const FF={
  get:(k,d)=>{try{const v=localStorage.getItem('ff_'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set:(k,v)=>localStorage.setItem('ff_'+k,JSON.stringify(v)),
  today:()=>new Date().toISOString().slice(0,10),
  toast(m){const c=document.getElementById('toasts');if(!c)return;const t=document.createElement('div');t.className='toast';t.textContent=m;c.append(t);setTimeout(()=>t.remove(),2500)},
  addXP(n){FF.set('xp',FF.get('xp',0)+n)}
};
document.documentElement.dataset.theme=FF.get('theme','dark');
(function layout(){
  const b=document.body.dataset.base||'',p=document.body.dataset.page;
  const L=[['index','Home'],['dashboard','Dashboard'],['focus','Focus'],['tasks','Tasks'],['games','Brain Arena'],['settings','Settings']];
  const h=document.createElement('header');h.className='nav';
  h.innerHTML=`<div class="nav-in"><a class="logo" href="${b}index.html"><span class="lg">◎</span>Apexdhyan</a>
  <button class="burger" aria-label="Menu" aria-expanded="false">☰</button>
  <nav class="links">${L.map(([k,n])=>`<a href="${b}${k}.html" class="${k==p||(k=='index'&&p=='home')?'on':''}">${n}</a>`).join('')}</nav>
  <button class="tgl" aria-label="Toggle theme">${FF.get('theme','dark')=='dark'?'☀️':'🌙'}</button></div>`;
  document.body.prepend(h);
  const bg=h.querySelector('.burger'),ln=h.querySelector('.links');
  bg.onclick=()=>{const o=ln.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
  h.querySelector('.tgl').onclick=e=>{const t=document.documentElement.dataset.theme=='dark'?'light':'dark';document.documentElement.dataset.theme=t;FF.set('theme',t);e.target.textContent=t=='dark'?'☀️':'🌙'};
  const f=document.createElement('footer');f.className='foot';
  f.innerHTML=`<div class="foot-in"><div><a class="logo" href="${b}index.html"><span class="lg">◎</span>Apexdhyan</a><p>Focus Better. Achieve More.<br>Your data stays on your device.</p></div>
  <div><h4>Productivity</h4><a href="${b}focus.html">Focus Timer</a><a href="${b}tasks.html">Tasks</a><a href="${b}dashboard.html">Dashboard</a></div>
  <div><h4>Brain Training</h4><a href="${b}games.html">Brain Arena</a><a href="${b}games/number-rings.html">Number Rings</a></div>
  <div><h4>More</h4><a href="${b}settings.html">Settings</a><a href="${b}index.html#faq">FAQ</a></div></div>
  <div class="foot-bt">© 2026 Apexdhyan · Developed with ❤ by <b>MR Apex Studio</b></div>`;
  document.body.append(f);
})();

/* ===== v2 interactive extras ===== */
FF.ctx=()=>FF.ac=FF.ac||new (window.AudioContext||window.webkitAudioContext)();
FF.beep=(f=660,d=.3)=>{try{const c=FF.ctx(),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}catch(e){}};
FF.confetti=()=>{for(let i=0;i<30;i++){const s=document.createElement('span');s.className='conf';s.textContent=['🎉','✨','⭐','🏆'][i%4];s.style.cssText=`left:${Math.random()*100}vw;animation-delay:${i*40}ms`;document.body.append(s);setTimeout(()=>s.remove(),2800)}};
FF.levelUp=l=>{const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="card center"><div style="font-size:3.4rem">🚀</div><h2>Level ${l}!</h2><p>Badhai ho, aap level up ho gaye.</p><button class="btn">Awesome</button></div>`;d.querySelector('button').onclick=()=>d.remove();document.body.append(d);FF.confetti();FF.beep(880,.4)};
FF.addXP=n=>{const o=Math.floor(FF.get('xp',0)/100);FF.set('xp',FF.get('xp',0)+n);const l=Math.floor(FF.get('xp',0)/100);if(l>o)FF.levelUp(l+1)};
FF.toastAct=(m,l,fn)=>{const c=document.getElementById('toasts');if(!c)return;const t=document.createElement('div');t.className='toast';t.append(m+' ');const b=document.createElement('button');b.className='btn ghost';b.style.cssText='padding:3px 12px;margin-left:8px';b.textContent=l;b.onclick=()=>{fn();t.remove()};t.append(b);c.append(t);setTimeout(()=>t.remove(),5000)};
FF.pop=(el,txt)=>{const r=el.getBoundingClientRect(),p=document.createElement('div');p.className='xpfloat';p.textContent=txt;p.style.left=r.left+'px';p.style.top=r.top+'px';document.body.append(p);setTimeout(()=>p.remove(),900)};
FF.count=(el,to,suf='')=>{const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(t0)};
document.querySelectorAll('[data-count]').forEach(e=>FF.count(e,+e.dataset.count,e.dataset.suf||''));
(function fx(){
  const g=document.createElement('div');g.className='glow';document.body.append(g);
  const tip=document.createElement('div');tip.className='tip';document.body.append(tip);
  addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';const t=e.target.closest&&e.target.closest('[data-tip]');if(!t){tip.style.display='none';return}tip.textContent=t.dataset.tip;tip.style.display='block';tip.style.left=e.clientX+12+'px';tip.style.top=e.clientY+14+'px'});
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll('.sec,.cta,.stats .card').forEach(e=>{e.classList.add('rv');io.observe(e)});
})();
(function pal(){
  const b=document.body.dataset.base||'',P=[['Home','index'],['Dashboard','dashboard'],['Focus Timer','focus'],['Tasks','tasks'],['Brain Arena','games'],['Settings','settings'],['Number Rings','games/number-rings'],['Memory Sequence','games/memory-sequence'],['Reaction Test','games/reaction-test'],['Quick Math','games/quick-math'],['Color Challenge','games/color-challenge'],['Find the Gold','games/find-the-gold']];
  let m=null;const close=()=>{m&&m.remove();m=null};
  function open(){if(m)return;m=document.createElement('div');m.className='modal pal';m.innerHTML='<div class="card"><input placeholder="Kahan jana hai? Type karo, Enter dabao"><div></div></div>';document.body.append(m);
    const i=m.querySelector('input'),l=m.querySelector('.card>div');let s=0,v=[];
    const r=()=>{const q=i.value.toLowerCase();v=P.filter(p=>p[0].toLowerCase().includes(q));s=Math.min(s,Math.max(0,v.length-1));l.innerHTML=v.map((p,k)=>`<a class="${k==s?'sel':''}" href="${b}${p[1]}.html">${p[0]}</a>`).join('')};
    i.oninput=()=>{s=0;r()};i.onkeydown=e=>{if(e.key=='ArrowDown'){s=Math.min(s+1,v.length-1);r();e.preventDefault()}else if(e.key=='ArrowUp'){s=Math.max(s-1,0);r();e.preventDefault()}else if(e.key=='Enter'&&v[s])location.href=b+v[s][1]+'.html'};
    m.onclick=e=>{if(e.target==m)close()};r();i.focus()}
  addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();open()}else if(e.key=='Escape')close()});
})();
