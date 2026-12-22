const header = document.querySelector('header');
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
const subs = [...document.querySelectorAll('.nav .sub')];
const ancho = matchMedia('(min-width:1291px)');

// Encabezado: se achica al bajar
const alBajar = () => header.classList.toggle('fijo', scrollY > 60);
addEventListener('scroll', alBajar, { passive: true });
alBajar();

// Submenús: con mouse se abren al pasar el cursor; con toque o teclado, al presionar
const abrir = (cual) => subs.forEach((s) => {
  s.classList.toggle('open', s === cual);
  s.firstElementChild.setAttribute('aria-expanded', s === cual);
});
let espera;
subs.forEach((s) => {
  const conMouse = (e) => e.pointerType === 'mouse' && ancho.matches;
  let ultimo;
  s.addEventListener('pointerenter', (e) => { if (conMouse(e)) { clearTimeout(espera); abrir(s); } });
  s.addEventListener('pointerleave', (e) => { if (conMouse(e)) espera = setTimeout(abrir, 180); });
  s.addEventListener('pointerdown', (e) => { ultimo = conMouse(e); });
  s.firstElementChild.addEventListener('click', (e) => {
    if (e.detail && ultimo) return;
    abrir(s.classList.contains('open') ? null : s);
  });
  s.addEventListener('focusout', (e) => { if (ancho.matches && e.relatedTarget && !s.contains(e.relatedTarget)) abrir(); });
});
document.addEventListener('click', (e) => { if (!e.target.closest('.nav .sub')) abrir(); });

// Menú del celular
const menu = (abierto) => {
  nav.classList.toggle('open', abierto);
  header.classList.toggle('abierto', abierto);
  document.body.classList.toggle('lock', abierto);
  burger.setAttribute('aria-expanded', abierto);
  if (!abierto) abrir();
};
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
ancho.addEventListener('change', () => menu(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (subs.some((s) => s.classList.contains('open'))) abrir(); else menu(false);
});

// Los bloques que están más abajo aparecen con suavidad al llegar a ellos
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const ojo = new IntersectionObserver((vistos) => vistos.forEach((v) => {
    if (!v.isIntersecting) return;
    v.target.classList.add('ver');
    ojo.unobserve(v.target);
    // al terminar, libera el elemento para que sus propias transiciones funcionen
    setTimeout(() => v.target.classList.remove('rev', 'ver'), 1300);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.two>*,.head,.why>div,.team>div,.gal>figure,.news>a,.year').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.setProperty('--d', `${Math.min([...el.parentElement.children].indexOf(el), 4) * 0.07}s`);
    el.classList.add('rev');
    ojo.observe(el);
  });
}

const form = document.querySelector('form');
if (form) form.addEventListener('submit', (e) => { e.preventDefault(); form.querySelector('.ok').hidden = false; });
