
const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}
menu.addEventListener('click',()=>{const active=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(active));menu.textContent=active?'Close':'Menu'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
document.querySelectorAll('.tabs button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.pub').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.type!==button.dataset.filter)}));
document.querySelectorAll('a[href^="#pub-"]').forEach(a=>a.addEventListener('click',()=>document.querySelector('.tabs [data-filter="all"]').click()));

const count=document.querySelector('#publication-count'); function updateCount(){const visible=document.querySelectorAll('.pub:not([hidden])').length;count.textContent=visible+' of '+document.querySelectorAll('.pub').length+' works';} document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',updateCount));updateCount();
if(location.hash.startsWith('#pub-'))document.querySelector('.tabs [data-filter=all]').click();
