const b=document.querySelector('.burger'),n=document.querySelector('.nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)});
document.querySelectorAll('.nav .sub>button').forEach(x=>x.addEventListener('click',()=>{const p=x.parentElement,o=!p.classList.contains('open');document.querySelectorAll('.nav .sub').forEach(s=>{s.classList.remove('open');s.firstElementChild.setAttribute('aria-expanded',false)});p.classList.toggle('open',o);x.setAttribute('aria-expanded',o)}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav .sub'))document.querySelectorAll('.nav .sub.open').forEach(s=>{s.classList.remove('open');s.firstElementChild.setAttribute('aria-expanded',false)})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.nav .sub.open').forEach(s=>s.classList.remove('open'))});
const f=document.querySelector('form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.ok').hidden=false});
