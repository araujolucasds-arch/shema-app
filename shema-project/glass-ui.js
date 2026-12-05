/* Shema — lightweight pointer-aware glass card motion */
(function(){
 'use strict';
 const CARD_SELECTOR=[
  '.hero-card','.quick-card','.recent-item','.insight-card','.surface','.panel',
  '.sermon-card','.library-tile','.analysis-card','.assistant-box',
  '.event-card','.series-card','.study-section-card','.sermon-point-card',
  '.teaching-course-card','.teaching-lesson-card','.diary-entry-card',
  '.reading-plan-card','.diary-plan-card','.bible-personal-item',
  '.bible-side-card','.bible-original-panel','.knowledge-ask',
  '.connections-area','.exegesis-section-card','.exegesis-tool-card',
  '.bible-comparison-shell'
 ].join(',');
 const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=window.matchMedia&&window.matchMedia('(hover: hover) and (pointer: fine)').matches;
 if(reduceMotion||!finePointer)return;
 let active=null;
 let raf=0;
 let latest=null;
 function findCard(target){return target&&target.closest?target.closest(CARD_SELECTOR):null;}
 function reset(card){
  if(!card)return;
  card.classList.remove('shema-glass-active');
  card.style.removeProperty('--shema-tilt-x');
  card.style.removeProperty('--shema-tilt-y');
  card.style.removeProperty('--shema-pointer-x');
  card.style.removeProperty('--shema-pointer-y');
  if(active===card)active=null;
 }
 function ensureSheen(card){
  if(!card.querySelector(':scope > .shema-glass-sheen')){
   const sheen=document.createElement('span');
   sheen.className='shema-glass-sheen';
   sheen.setAttribute('aria-hidden','true');
   card.appendChild(sheen);
  }
  card.classList.add('shema-glass-card');
 }
 function paint(){
  raf=0;
  if(!latest||!active)return;
  const p=latest,rect=active.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const x=Math.max(0,Math.min(1,(p.clientX-rect.left)/rect.width));
  const y=Math.max(0,Math.min(1,(p.clientY-rect.top)/rect.height));
  active.style.setProperty('--shema-pointer-x',(x*100).toFixed(1)+'%');
  active.style.setProperty('--shema-pointer-y',(y*100).toFixed(1)+'%');
  active.style.setProperty('--shema-tilt-y',((x-.5)*5).toFixed(2)+'deg');
  active.style.setProperty('--shema-tilt-x',((.5-y)*4).toFixed(2)+'deg');
 }
 document.addEventListener('pointermove',function(event){
  if(event.pointerType==='touch')return;
  const card=findCard(event.target);
  if(!card)return;
  if(active&&active!==card)reset(active);
  if(active!==card){active=card;ensureSheen(card);card.classList.add('shema-glass-active');}
  latest={clientX:event.clientX,clientY:event.clientY};
  if(!raf)raf=requestAnimationFrame(paint);
 },{passive:true});
 document.addEventListener('pointerout',function(event){
  if(!active)return;
  const from=findCard(event.target),to=findCard(event.relatedTarget);
  if(from===active&&to!==active)reset(active);
 });
 document.addEventListener('pointercancel',function(){reset(active);});
 document.addEventListener('focusin',function(event){
  const card=findCard(event.target);
  if(card){ensureSheen(card);card.classList.add('shema-glass-card');}
 });
})();
