// Filters progressively enhance the static project list; all links work without JavaScript.
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  let count=0;
  document.querySelectorAll('[data-kind]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.kind!==button.dataset.filter;if(!card.hidden)count++;});
  const status=document.querySelector('[data-filter-status]');if(status)status.textContent=`${count}개 프로젝트 표시`;
}));
document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>window.print()));
// GIF playback is opt-in to respect reduced motion and keep the overview calm.
document.querySelectorAll('[data-motion]').forEach(button=>button.addEventListener('click',()=>{
 const image=button.parentElement.querySelector('img');const playing=button.getAttribute('aria-pressed')==='true';
 image.src=playing?image.dataset.still:image.dataset.gif;button.setAttribute('aria-pressed',String(!playing));button.textContent=playing?'GIF 재생':'GIF 정지';
}));
// When arriving from an anchor, native navigation remains the source of focus and history.
