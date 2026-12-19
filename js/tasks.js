const $=id=>document.getElementById(id);let tasks=FF.get('tasks',[]),edit=null,dragId=null;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
const dl=d=>d==day(0)?'Today':d==day(1)?'Tomorrow':d;
const save=()=>{FF.set('tasks',tasks);render()};
function render(){
 const q=$('q').value.toLowerCase(),f=$('flt').value;
 const v=tasks.filter(t=>t.title.toLowerCase().includes(q)&&(f=='all'||(f=='done')==t.done));
 const d=tasks.filter(t=>t.done).length;$('pb').style.width=(tasks.length?d/tasks.length*100:0)+'%';$('pt').textContent=`${d}/${tasks.length} completed`;
 $('list').innerHTML=v.map(t=>{const od=!t.done&&t.due&&t.due<day(0);return `<li draggable="true" data-id="${t.id}" class="${t.done?'done':''} ${od?'over':''}"><input type="checkbox" data-a="d" ${t.done?'checked':''} aria-label="Done"><span class="t">${edit==t.id?`<input id="ei" value="${esc(t.title)}">`:esc(t.title)} <span class="pri p-${t.pri}">${t.pri}</span> <small>· ${t.cat}${t.due?' · '+(od?'Overdue · ':'')+dl(t.due):''}${t.focusMin?' · ⏱ '+t.focusMin+'m':''}</small></span><button class="btn ghost" data-a="f">Focus</button><button class="btn ghost" data-a="e">${edit==t.id?'Save':'Edit'}</button><button class="btn danger" data-a="x">Delete</button></li>`}).join('')||'<li>No tasks found. Add one above!</li>';
 if(edit&&$('ei'))$('ei').focus()}
$('f').onsubmit=e=>{e.preventDefault();tasks.push({id:Date.now(),title:$('t').value.trim(),cat:$('cat').value,pri:$('pri').value,due:$('due').value,done:false});$('f').reset();FF.toast('Task added');save()};
$('qt').onclick=e=>{const n=e.target.dataset.q;if(n!=null)$('due').value=day(+n)};
function commit(id){const t=tasks.find(x=>x.id==id),i=$('ei');if(t&&i&&i.value.trim())t.title=i.value.trim();edit=null;save()}
$('list').onclick=e=>{const a=e.target.dataset.a,li=e.target.closest('li'),id=li&&+li.dataset.id,t=tasks.find(x=>x.id==id);if(!t||!a)return;
 if(a=='d'){t.done=e.target.checked;t.doneAt=t.done?FF.today():null;if(t.done){FF.pop(e.target,'+5 XP');FF.addXP(5)}}
 else if(a=='e'){if(edit==id)return commit(id);edit=id}
 else if(a=='f'){FF.set('focus_task',id);location.href='focus.html';return}
 else if(a=='x'){const i=tasks.indexOf(t);tasks.splice(i,1);save();FF.toastAct('Task deleted','Undo',()=>{tasks.splice(i,0,t);save()});return}
 save()};
$('list').onkeydown=e=>{if(e.target.id!='ei')return;const id=+e.target.closest('li').dataset.id;if(e.key=='Enter')commit(id);else if(e.key=='Escape'){edit=null;render()}};
$('list').ondragstart=e=>{const li=e.target.closest('li');if(!li)return;dragId=+li.dataset.id;li.classList.add('drag')};
$('list').ondragend=e=>{e.target.classList&&e.target.classList.remove('drag')};
$('list').ondragover=e=>e.preventDefault();
$('list').ondrop=e=>{e.preventDefault();const li=e.target.closest('li');if(!li||dragId==null)return;const to=+li.dataset.id;if(to==dragId)return;
 const from=tasks.findIndex(x=>x.id==dragId),m=tasks.splice(from,1)[0];tasks.splice(tasks.findIndex(x=>x.id==to),0,m);dragId=null;save()};
$('q').oninput=$('flt').onchange=render;render();
