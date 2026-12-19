const th=document.getElementById('theme');th.value=FF.get('theme','dark');
th.onchange=()=>{FF.set('theme',th.value);document.documentElement.dataset.theme=th.value;FF.toast('Theme saved')};
document.getElementById('exp').onclick=()=>{const d={};Object.keys(localStorage).filter(k=>k.startsWith('ff_')).forEach(k=>d[k]=localStorage[k]);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='apexdhyan-data.json';a.click()};
document.getElementById('rst').onclick=()=>{if(confirm('Erase ALL Apexdhyan data?')){Object.keys(localStorage).filter(k=>k.startsWith('ff_')).forEach(k=>localStorage.removeItem(k));FF.toast('Data reset');setTimeout(()=>location.reload(),600)}};
