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
  const mostrar = (el, demora) => {
    el.style.setProperty('--d', `${demora}s`);
    el.classList.add('ver');
    // al terminar, libera el elemento para que sus propias transiciones funcionen
    setTimeout(() => el.classList.remove('rev', 'ver'), demora * 1000 + 1300);
  };
  const observar = (els, opciones, alVer) => {
    const ojo = new IntersectionObserver((vistos) => vistos.forEach((v) => {
      if (!v.isIntersecting) return;
      ojo.unobserve(v.target);
      alVer(v.target);
    }), opciones);
    els.forEach((el) => ojo.observe(el));
  };
  const ocultar = (selector) => [...document.querySelectorAll(selector)].filter((el) => {
    const abajo = el.getBoundingClientRect().top >= innerHeight;
    if (abajo) el.classList.add('rev');
    return abajo;
  });

  observar(ocultar('.two>*,.head,.team>div,.gal>figure,.news>a,.year'), { rootMargin: '0px 0px -8% 0px' },
    (el) => mostrar(el, Math.min([...el.parentElement.children].indexOf(el), 4) * 0.07));

  // «¿Por qué estudiar…?»: los cuadros aparecen uno por uno. En celular, cada uno al llegar a él.
  const cuadros = ocultar('.why>div');
  if (matchMedia('(max-width:760px)').matches) observar(cuadros, { threshold: 0.25 }, (el) => mostrar(el, 0));
  else if (cuadros.length) observar([cuadros[0].parentElement], { threshold: 0.3 }, () => cuadros.forEach((el, i) => mostrar(el, i * 0.35)));
}

const form = document.querySelector('form');
if (form) form.addEventListener('submit', (e) => { e.preventDefault(); form.querySelector('.ok').hidden = false; });
