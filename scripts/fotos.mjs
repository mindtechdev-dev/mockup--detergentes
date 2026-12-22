// Descarga las fotos que falten en public/img desde los sitios actuales de la UACh.
import { access, mkdir, writeFile } from 'node:fs/promises';

const U='https://iambientalpm.uach.cl/wp-content/uploads/';
const S='2020/12/Screenshot_20210320_',A='_com.instagram.android_2.jpg';
const src={
  playa:U+'2020/12/Screenshot_2021-09-29-15-36-32-115'+A,
  planta:U+S+'163206'+A,
  planta2:U+'2020/12/Salida-a-terreno-Planta-de-Tratamiento-de-Aguas-Servidas-Los-Muermos..jpg',
  charla:U+S+'164232'+A,
  charla2:U+S+'164224'+A,
  panama:U+'2020/12/Captura.png',
  dae:U+'2020/12/Ganadores-de-proyecto-DAE-Iv%C3%A1n-Vera-y-Joaquin-Soto.jpg',
  limpieza:U+S+'163245'+A,
  limpieza2:U+'2020/12/Limpieza-de-playa.jpg',
  limpieza3:U+'2020/12/Limpieza-de-playa-2.jpg',
  gen:U+'2020/04/generacion-2019.jpg',
  regala:U+'2021/01/regala-verde.jpg',
  reyes:U+'2021/05/Mg.-Diego-Reyes-1.jpg',
  logo:'https://dimev.uach.cl/wp-content/uploads/2024/12/logo-v2-170x100.png',
};

const dir = new URL('../public/img/', import.meta.url);
await mkdir(dir, { recursive: true });
let faltan = 0;
await Promise.all(Object.entries(src).map(async ([nombre, url]) => {
  const archivo = new URL(`${nombre}.${url.split('.').pop()}`, dir);
  if (await access(archivo).then(() => true, () => false)) return;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error(`respuesta ${r.status}`);
    await writeFile(archivo, Buffer.from(await r.arrayBuffer()));
    console.log('foto descargada:', nombre);
  } catch (e) {
    faltan++;
    console.warn('FOTO FALTANTE:', nombre, e.message);
  }
}));
if (faltan && process.env.VERCEL) process.exit(1);
