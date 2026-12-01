'use strict';
const offers = [
 {id:'m1',category:'mac',name:'MacBook Pro 14″',specs:'M1 Pro · 16 ГБ · SSD 512 ГБ',price:365000,source:'olx',condition:'used',badge:'Ниже порога поиска',photo:'macbook'},
 {id:'g1',category:'gpu',name:'GeForce RTX 4070',specs:'12 ГБ · GDDR6X',price:42000,source:'avito',condition:'used',badge:'Пример для сравнения',photo:'gpu'},
 {id:'c1',category:'console',name:'PlayStation 5 Slim',specs:'1 ТБ · дисковод · 1 геймпад',price:175000,source:'olx',condition:'used',badge:'В пределах бюджета',photo:'console'},
 {id:'m2',category:'mac',name:'MacBook Pro 14″',specs:'M2 Pro · 16 ГБ · SSD 512 ГБ',price:465000,source:'olx',condition:'used',badge:'Конфигурация для мониторинга',photo:'macbook'},
 {id:'g2',category:'gpu',name:'GeForce RTX 4060',specs:'8 ГБ · GDDR6',price:28000,source:'avito',condition:'new',badge:'Новое устройство',photo:'gpu'},
 {id:'c2',category:'console',name:'Xbox Series X',specs:'1 ТБ · дисковод · 1 геймпад',price:185000,source:'olx',condition:'used',badge:'В пределах бюджета',photo:'console'},
 {id:'m3',category:'mac',name:'MacBook Pro 14″',specs:'M3 Pro · 18 ГБ · SSD 512 ГБ',price:620000,source:'olx',condition:'used',badge:'Конфигурация для мониторинга',photo:'macbook'},
 {id:'g3',category:'gpu',name:'Radeon RX 7800 XT',specs:'16 ГБ · GDDR6',price:45000,source:'avito',condition:'used',badge:'Пример для сравнения',photo:'gpu'}
];
const state={category:'all',saved:new Set(),query:'',sort:'recommended',budget:'all',sources:new Set(['avito','olx']),conditions:new Set(['used','new']),onlySaved:false};
let storageAvailable=true;
try{const stored=JSON.parse(localStorage.getItem('hunter-saved')||'[]');if(Array.isArray(stored))state.saved=new Set(stored.filter(id=>offers.some(o=>o.id===id)));}catch{storageAvailable=false;}
const $=s=>document.querySelector(s);
const money=new Intl.NumberFormat('ru-RU');
const bookmark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
let toastTimer;
function notify(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600);}
function filtered(){return offers.filter(o=>(state.category==='all'||o.category===state.category)&&state.sources.has(o.source)&&state.conditions.has(o.condition)&&(!state.onlySaved||state.saved.has(o.id))&&(state.budget==='all'||o.price<=Number(state.budget))&&`${o.name} ${o.specs}`.toLocaleLowerCase('ru').includes(state.query));}
function render(){
 let list=filtered();
 if(state.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'ru'));
 if(state.sort==='price-asc')list.sort((a,b)=>a.source.localeCompare(b.source)||a.price-b.price);
 $('#result-count').textContent=`Найдено: ${list.length} из ${offers.length} · демо`;
 $('#empty').hidden=list.length>0;
 let lastSource='';
 $('#listings').innerHTML=list.map(o=>{
  const saved=state.saved.has(o.id);let heading='';
  if(state.sort==='price-asc'&&lastSource!==o.source){lastSource=o.source;heading=`<h3 class="currency-heading">${o.source==='avito'?'Рубли · Avito, Москва':'Тенге · OLX, Алматы'}</h3>`;}
  return `${heading}<article class="listing"><div class="listing-image"><img src="https://hakote2000-sys.github.io/hunter-site/assets/${o.photo}.jpg" width="164" height="137" loading="lazy" alt="Иллюстрация категории ${o.category==='gpu'?'видеокарт':o.category==='mac'?'ноутбуков':'консолей'}"></div><div class="listing-info"><h3>${o.name}</h3><p class="listing-specs">${o.specs}</p><p class="listing-meta">${o.source==='avito'?'Avito · Москва':'OLX · Алматы'} · ${o.condition==='new'?'Новое':'Б/у'}</p><span class="listing-badge">${o.badge}</span></div><div class="listing-price"><strong>${money.format(o.price)} ${o.source==='avito'?'₽':'₸'}</strong><small>демонстрационная цена</small><button class="save-button" data-save="${o.id}" aria-pressed="${saved}" aria-label="${saved?'Убрать из избранного':'Сохранить в избранное'}: ${o.name}, ${o.specs}">${bookmark}<span>${saved?'Сохранено':'Сохранить'}</span></button></div></article>`;
 }).join('');
 $('#saved-count').textContent=state.saved.size;
 $('#saved-nav').setAttribute('aria-pressed',String(state.onlySaved));
 $('#only-saved').checked=state.onlySaved;
 document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===state.category)));
}
function reset(){Object.assign(state,{category:'all',query:'',sort:'recommended',budget:'all',sources:new Set(['avito','olx']),conditions:new Set(['used','new']),onlySaved:false});$('#search').value='';$('#sort').value='recommended';$('#budget').value='all';document.querySelectorAll('input[name=source],input[name=condition]').forEach(i=>i.checked=true);render();}
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{state.category=b.dataset.category;render();}));
$('#search').addEventListener('input',e=>{state.query=e.target.value.toLocaleLowerCase('ru').trim();render();});
document.querySelectorAll('input[name=source],input[name=condition]').forEach(i=>i.addEventListener('change',()=>{state.sources=new Set([...document.querySelectorAll('input[name=source]:checked')].map(i=>i.value));state.conditions=new Set([...document.querySelectorAll('input[name=condition]:checked')].map(i=>i.value));render();}));
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;render();});
$('#budget').addEventListener('change',e=>{state.budget=e.target.value;render();});
$('#only-saved').addEventListener('change',e=>{state.onlySaved=e.target.checked;render();});
$('#saved-nav').addEventListener('click',()=>{state.onlySaved=!state.onlySaved;render();$('#catalog').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});
$('#reset').addEventListener('click',reset);$('#empty-reset').addEventListener('click',reset);
$('#listings').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const id=b.dataset.save;if(state.saved.has(id)){state.saved.delete(id);notify('Предложение удалено из избранного');}else{state.saved.add(id);notify('Предложение сохранено');}try{localStorage.setItem('hunter-saved',JSON.stringify([...state.saved]));}catch{storageAvailable=false;}render();document.querySelector(`[data-save="${id}"]`)?.focus({preventScroll:true});if(!storageAvailable)notify('Избранное доступно до закрытия этой страницы');});
document.querySelector('.text-link')?.addEventListener('click',()=>{state.category='mac';state.onlySaved=false;render();});
render();

