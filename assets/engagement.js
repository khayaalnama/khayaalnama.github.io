import {config} from './engagement-config.js';
const panel=document.querySelector('[data-eng-post]');
const summaries=[...document.querySelectorAll('[data-eng-id]')];
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e;};
async function start(){
 if(!config.projectId||!config.apiKey||(!panel&&!summaries.length))return;
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 const [{initializeApp},auth,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const app=initializeApp(config),db=F.getFirestore(app),a=auth.getAuth(app);
 await a.authStateReady();if(!a.currentUser)await auth.signInAnonymously(a);const uid=a.currentUser.uid;
 const coll=(id,type)=>F.collection(db,'khayaals',id,type);
 const count=async q=>(await F.getCountFromServer(q)).data().count;
 const approved=id=>F.query(coll(id,'comments'),F.where('approved','==',true));
 async function stats(id){const [reads,likes,comments,...stars]=await Promise.all([count(coll(id,'reads')),count(coll(id,'likes')),count(approved(id)),...[1,2,3,4,5].map(n=>count(F.query(coll(id,'ratings'),F.where('value','==',n))))]);const total=stars.reduce((a,b)=>a+b,0);return {reads,likes,comments,total,avg:total?stars.reduce((a,b,i)=>a+b*(i+1),0)/total:0};}
 const paths={eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',comment:'M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.8-5A9 9 0 1 1 21 11Z',star:'m12 3 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9Z'};
 function icon(kind){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('eng-icon',kind);const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[kind]);svg.append(p);return svg;}
 function metric(kind,n,label,href){const e=el(href?'a':'span','','eng-metric');if(href)e.href=href;e.setAttribute('aria-label',`${n} ${label}`);e.title=`${n} ${label}`;e.append(icon(kind),document.createTextNode(String(n)));return e;}
 function display(target,s,href){target.replaceChildren();if(s.reads)target.append(metric('eye',s.reads,'reads'));if(s.likes)target.append(metric('heart',s.likes,'appreciations'));if(s.comments)target.append(metric('comment',s.comments,'comments',href));if(s.total)target.append(metric('star',s.avg.toFixed(1),'average rating'));target.hidden=!target.childElementCount;}
 // Only fetch visible archive entries; pagination and search reveal new entries automatically.
 const observer=new IntersectionObserver(items=>items.forEach(async item=>{if(!item.isIntersecting)return;const e=item.target.querySelector('[data-eng-id]');observer.unobserve(item.target);if(!e)return;try{display(e,await stats(e.dataset.engId),e.closest('.entry')?.querySelector('a.read')?.href+'#reader-reflections');}catch(err){console.warn('Engagement unavailable',err);}}));
 summaries.forEach(e=>{e.hidden=false;observer.observe(e.closest('.entry')||e);});
 if(!panel)return;
 const id=panel.dataset.engPost, ref=type=>F.doc(coll(id,type),uid);
 panel.hidden=false;const status=el('p','','eng-status');status.setAttribute('role','status');
 const summary=el('p','','eng-summary');document.querySelector('.article-head')?.append(summary);panel.append(el('h2','Did this Khayaal resonate with you?'));const controls=el('div','','eng-controls');panel.append(controls);
 const like=el('button','','eng-heart');like.type='button';like.setAttribute('aria-label','Appreciate this reflection');const likeCount=el('span','0');like.append(icon('heart'),likeCount);controls.append(like);
 const rating=el('div','','eng-stars');rating.setAttribute('aria-label','Rate this reflection');controls.append(rating);const commentLink=metric('comment',0,'comments','#reader-reflections');controls.append(commentLink);
 let liked=false,value=0;const buttons=[];
 function paint(){like.classList.toggle('is-liked',liked);like.setAttribute('aria-pressed',String(liked));buttons.forEach((b,i)=>{b.classList.toggle('is-rated',i<value);b.setAttribute('aria-pressed',String(i+1===value));});}
 async function refresh(){const s=await stats(id);display(summary,s,'#reader-reflections');likeCount.textContent=s.likes;commentLink.replaceChildren(icon('comment'),document.createTextNode(String(s.comments)));commentLink.setAttribute('aria-label',`${s.comments} comments`);}
 let busy=false;async function action(fn){if(busy)return;busy=true;try{await fn();paint();await refresh();}catch(e){status.textContent='Could not save. Please try again later.';console.warn(e);}finally{busy=false;}}
 like.onclick=()=>action(async()=>{if(liked)await F.deleteDoc(ref('likes'));else await F.setDoc(ref('likes'),{value:true});liked=!liked;if(liked){like.classList.remove('pop');void like.offsetWidth;like.classList.add('pop');}});
 for(let i=1;i<=5;i++){const b=el('button');b.append(icon('star'));b.type='button';b.setAttribute('aria-label',`Rate ${i} out of 5`);b.onclick=()=>action(async()=>{await F.setDoc(ref('ratings'),{value:i});value=i;});buttons.push(b);rating.append(b);}
 const heading=el('h2','Reader Reflections');heading.id='reader-reflections';panel.append(heading,el('p','Every thought opens another window. What did this Khayaal awaken in you?'));
 const comments=el('div');panel.append(comments);
 const form=el('form','','eng-form'),name=el('input'),body=el('textarea'),submit=el('button','Share Reflection','eng-button');name.placeholder='Anonymous';name.maxLength=60;body.required=true;body.maxLength=2000;body.rows=4;submit.type='submit';
 for(const [label,input] of [['Your name (optional)',name],['Your reflection',body]]){const l=el('label',label);l.append(input);form.append(l);}form.append(submit);panel.append(form,status,el('small','Comments are moderated before publication. Anonymous sign-in stores your engagement in this browser.'));
 form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{await F.setDoc(ref('comments'),{name:name.value.trim()||'Anonymous',body:body.value.trim(),approved:false,createdAt:F.serverTimestamp()});status.textContent='Reflection submitted for moderation.';body.value='';}catch(err){status.textContent='Unable to submit. Only one reflection per reader per article is allowed.';}finally{submit.disabled=false;}};
 try{const r=await F.getDoc(ref('reads'));if(!r.exists())await F.setDoc(ref('reads'),{value:true});}catch(e){console.warn(e);}
 try{const [l,r]=await Promise.all([F.getDoc(ref('likes')),F.getDoc(ref('ratings'))]);liked=l.exists();value=r.exists()?r.data().value:0;paint();await refresh();const snapshot=await F.getDocs(F.query(approved(id),F.limit(100)));const docs=snapshot.docs.map(d=>d.data()).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));for(const d of docs){const c=el('article','','eng-comment');c.append(el('strong',d.name),el('p',d.body));comments.append(c);}}catch(e){status.textContent='Engagement is temporarily unavailable.';console.warn(e);}
}
start().catch(e=>console.warn('Engagement setup unavailable',e));
