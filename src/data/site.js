export const ADMISION = 'https://www.uach.cl/admision';
export const INSTAGRAM = 'https://www.instagram.com/ambientaluach/';
const ACTUAL = 'https://iambientalpm.uach.cl/';

// [texto, enlace] o [texto, [submenú]]
export const menu=[['La carrera',[['Descripción','/descripcion/'],
  ['Perfil de egreso','/perfil-de-egreso/'],
  ['Título y grado','/titulo-y-grado-academico/']]],
  ['Admisión',[['Requisitos PAES','/requisitos-psu/'],
  ['Becas y beneficios','https://www.uach.cl/admision/principal/becas-y-beneficios'],
  ['Simula tu ingreso','https://www.uach.cl/dw/admision/simulador.php']]],
  ['Plan de estudios',[['Malla curricular','/malla-curricular/'],
  ['Programa (PDF)','https://iambientalpm.uach.cl/wp-content/themes/mapsi/programa.pdf']]],
  ['Cuerpo académico','/equipo-humano/'],
  ['Estudiantes',[['Vinculación','/vinculacion/'],
  ['Fotografías','/fotografias/'],
  ['Reglamento (PDF)','https://www.uach.cl/uach/_file/resolucion_010_2014_rae.pdf']]],
  ['Noticias','/noticias/'],
  ['Contacto','/contacto/']];

// [ícono, título, texto]
export const datos = [
  ['cap', 'Título', 'Ingeniero(a) Ambiental'],
  ['book', 'Grado', 'Licenciado(a) en Ciencias Ambientales'],
  ['cal', 'Duración', '10 semestres'],
  ['sun', 'Régimen', 'Diurno, semestral'],
  ['pin', 'Sede', 'Puerto Montt'],
];

export const razones=[['work','Campo laboral amplio','Empresas, consultoras, servicios públicos, investigación y ejercicio independiente de la profesión.'],
  ['map','Demanda en la región','La salmonicultura, la construcción y la energía requieren estudios de impacto ambiental.'],
  ['doc','Gestión y normativa','Aprendes a aplicar la normativa ambiental y sanitaria al diseñar, ejecutar y fiscalizar proyectos.'],
  ['leaf','Ciencia con ética','Matemáticas, ciencias naturales y ciencias sociales, con compromiso hacia las personas y el medio ambiente.'],
  ['team','Aprendizaje en terreno','Visitas a plantas de tratamiento, limpiezas de playa, charlas y campañas con la comunidad.']];

// La primera noticia sale grande.
export const noticias = [
  { fecha: '12 de junio de 2021', titulo: 'Contaminación acústica', resumen: 'Una reflexión sobre el ruido y sus efectos en la salud de las personas y en la fauna silvestre.', foto: 'reyes', href: ACTUAL + 'la-contaminacion-luminica/' },
  { fecha: '18 de mayo de 2021', titulo: '17 de mayo, Día del Reciclaje', foto: 'limpieza3', href: ACTUAL + 'noticias/' },
  { fecha: '28 de diciembre de 2020', titulo: 'Estudiantes concretaron la campaña “Regala Verde”', foto: 'regala', href: ACTUAL + 'estudiantes-de-ing-ambiental-uach-concretaron-campana-regala-verde/' },
];

// Agregar `foto: 'archivo.jpg'` (en public/img) cuando el cliente la envíe.
export const director = { nombre: 'Carlos Molinet', cargo: 'Director de la Escuela' };
export const porConfirmar = { nombre: 'Nombre por confirmar', cargo: 'Especialidad' };
