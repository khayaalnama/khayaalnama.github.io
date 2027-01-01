/* Khayaalnama: motion only; no content or permanent layout changes. */
(()=>{
'use strict';
if(document.getElementById('kh-motion-style'))return;
const style=document.createElement('style');style.id='kh-motion-style';style.textContent=`
@media(prefers-reduced-motion:no-preference){
.hero .hero-kicker,.hero .hero-title,.hero .scripts,.hero .hero-tagline,.hero .hero-description,.hero .hero-categories{animation:kh-enter .85s ease-out both}
.hero .hero-kicker{animation-delay:.05s}.hero .hero-title{animation-delay:.18s}.hero .scripts{animation-delay:.32s}.hero .hero-tagline{animation-delay:.48s}.hero .hero-description{animation-delay:.62s}.hero .hero-categories{animation-delay:.75s}
@keyframes kh-enter{from{opacity:0;translate:0 9px}to{opacity:1;translate:0 0}}
.hero .hero-art{animation:kh-engrave 1.5s .15s ease-out both;translate:0 var(--kh-parallax,0px)}
@keyframes kh-engrave{from{opacity:0;clip-path:inset(0 0 0 12%)}to{opacity:1;clip-path:inset(0)}}
.hero.kh-branches{animation:kh-breeze 9s ease-in-out infinite}
@keyframes kh-breeze{0%,100%{background-position:left top,left bottom,center}50%{background-position:left 3px top 2px,left 2px bottom 3px,center}}
.hero .hero-rule::after{animation:kh-gold 6s ease-in-out infinite}
@keyframes kh-gold{0%,65%,100%{filter:none}76%{filter:brightness(1.35) drop-shadow(0 0 3px #c6a15b)}86%{filter:none}}
.hero .hero-categories span{transition:translate .25s,box-shadow .25s}
@media(hover:hover){.hero .hero-categories span:hover{translate:0 -3px;box-shadow:0 4px 9px #785b3026}}
.hero .hero-down{animation:kh-arrow 3s ease-in-out infinite}@keyframes kh-arrow{0%,100%{translate:0 0}50%{translate:0 4px}}
[data-essay].kh-reveal{animation:kh-enter .8s ease-out both}
html.kh-theme-motion,html.kh-theme-motion body,html.kh-theme-motion body *:not(svg):not(svg *){transition-property:background-color,color,border-color,box-shadow,fill,stroke;transition-duration:.65s;transition-timing-function:ease}
}
`;document.head.append(style);
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero:has(.hero-copy)');
if(hero){const bg=getComputedStyle(hero).backgroundImage;if(bg.includes('branch-gold')&&bg.includes('branch-olive')&&bg.includes('paper-grain'))hero.classList.add('kh-branches');let pending=false;const update=()=>{pending=false;const y=(!mq.matches&&innerWidth>750)?Math.min(10,Math.max(0,-hero.getBoundingClientRect().top)*.035):0;hero.style.setProperty('--kh-parallax',y+'px')};const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);mq.addEventListener?.('change',schedule);update();}
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){if(!mq.matches)e.target.classList.add('kh-reveal');observer.unobserve(e.target)}}},{threshold:0.12});document.querySelectorAll('#essay-list [data-essay]').forEach(el=>observer.observe(el));}
let timer;document.querySelector('#theme')?.addEventListener('click',()=>{if(mq.matches)return;document.documentElement.classList.add('kh-theme-motion');clearTimeout(timer);timer=setTimeout(()=>document.documentElement.classList.remove('kh-theme-motion'),750)},true);
})();
