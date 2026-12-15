
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')})}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const destinationSearch=document.querySelector('#destinationSearch');
const destinationRegion=document.querySelector('#destinationRegion');
const destinationCards=[...document.querySelectorAll('[data-destination]')];
function filterDestinations(){if(!destinationCards.length)return;const q=(destinationSearch?.value||'').toLowerCase();const r=destinationRegion?.value||'all';let count=0;destinationCards.forEach(card=>{const matchText=card.textContent.toLowerCase().includes(q);const matchRegion=r==='all'||card.dataset.region===r;card.hidden=!(matchText&&matchRegion);if(!card.hidden)count++});const empty=document.querySelector('#emptyDestinations');if(empty)empty.hidden=count!==0}
destinationSearch?.addEventListener('input',filterDestinations);destinationRegion?.addEventListener('change',filterDestinations);
document.querySelectorAll('.heart-btn').forEach(btn=>{const key='wanderveda-saved';let saved=JSON.parse(localStorage.getItem(key)||'[]');const name=btn.dataset.save;const paint=()=>{btn.textContent=saved.includes(name)?'♥ Saved':'♡ Save';btn.setAttribute('aria-pressed',saved.includes(name)?'true':'false')};paint();btn.addEventListener('click',()=>{saved=saved.includes(name)?saved.filter(x=>x!==name):[...saved,name];localStorage.setItem(key,JSON.stringify(saved));paint()})});
const contactForm=document.querySelector('#contactForm');if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#formNotice');if(status){status.style.display='block';status.textContent='Thanks! This demo form is working locally. Connect it to a form service or backend to receive real submissions.'}contactForm.reset()})}
