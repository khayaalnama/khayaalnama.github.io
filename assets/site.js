const theme=document.querySelector('#theme');function sync(){theme.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'))}sync();theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('kh-theme',next)}catch(e){}sync()});const search=document.querySelector('#search');
if(search){
 const list=document.querySelector('#essay-list'), nav=document.querySelector('#archive-pagination'), results=document.querySelector('#results'), count=document.querySelector('#archive-count');
 const entries=Array.from(list.querySelectorAll('[data-essay]')).sort((a,b)=>Number(b.dataset.number)-Number(a.dataset.number));
 entries.forEach(el=>list.append(el));
 const size=25; let page=1;
 function render(move=false){
  const q=search.value.trim().toLowerCase(), matches=entries.filter(el=>el.textContent.toLowerCase().includes(q));
  const pages=Math.max(1,Math.ceil(matches.length/size)); page=Math.min(page,pages);
  const start=(page-1)*size, visible=new Set(matches.slice(start,start+size));
  entries.forEach(el=>el.hidden=!visible.has(el));
  results.textContent=q?`${matches.length} matching Khayaal${matches.length===1?'':'s'}`:'';
  count.textContent=matches.length?`Showing ${start+1}–${Math.min(start+size,matches.length)} of ${matches.length} reflections`:'No reflections found.';
  nav.replaceChildren(); nav.hidden=pages<=1;
  function button(label,target,disabled=false,current=false){const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;if(current)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{page=target;render(true)});nav.append(b);}
  if(pages>1){button('← Previous',page-1,page===1);for(let i=1;i<=pages;i++){if(i===1||i===pages||Math.abs(i-page)<=2)button(String(i),i,false,i===page);else if(i===2||i===pages-1){const s=document.createElement('span');s.textContent='…';nav.append(s);}}button('Next →',page+1,page===pages);}
  if(move){list.setAttribute('tabindex','-1');list.focus({preventScroll:true});list.scrollIntoView({block:'start'});}
 }
 search.addEventListener('input',()=>{page=1;render()});render();
}


;(()=>{const terms=document.querySelectorAll('.gloss');if(!terms.length)return;const pop=document.createElement('div');pop.id='gloss-popup';pop.className='gloss-popup';pop.setAttribute('role','tooltip');pop.hidden=true;document.body.append(pop);let active=null,pinned=false;function close(){if(active)active.removeAttribute('aria-describedby');active=null;pinned=false;pop.hidden=true}function show(el){if(active&&active!==el)close();active=el;pop.textContent=el.dataset.definition;pop.lang=el.dataset.definitionLang||'en';pop.hidden=false;el.setAttribute('aria-describedby',pop.id);const r=el.getBoundingClientRect(),p=pop.getBoundingClientRect();pop.style.left=Math.max(12,Math.min(r.left+(r.width-p.width)/2,innerWidth-p.width-12))+'px';pop.style.top=Math.max(8,r.bottom+p.height+10>innerHeight?r.top-p.height-8:r.bottom+8)+'px'}terms.forEach(el=>{el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pinned)show(el)});el.addEventListener('pointerleave',()=>{if(!pinned&&document.activeElement!==el)close()});el.addEventListener('focus',()=>show(el));el.addEventListener('blur',()=>close());el.addEventListener('click',()=>{if(active===el&&pinned)close();else{show(el);pinned=true}})});document.addEventListener('pointerdown',e=>{if(!e.target.closest('.gloss'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});window.addEventListener('scroll',close,{passive:true});window.addEventListener('resize',close)})();
