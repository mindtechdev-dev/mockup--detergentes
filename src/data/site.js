export const ADMISION = 'https://www.uach.cl/admision';
export const INSTAGRAM = 'https://www.instagram.com/ambientaluach/';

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

// La primera noticia sale grande. Cada una tiene su página en /noticias/<slug>/.
export const noticias = [
  {
    slug: 'contaminacion-acustica', fecha: '12 de junio de 2021', foto: 'reyes',
    titulo: 'Contaminación acústica',
    resumen: 'Una reflexión sobre el ruido y sus efectos en la salud de las personas y en la fauna silvestre.',
    autor: 'Diego Reyes Espinoza, entonces director de la Escuela',
    texto: [
      'El ruido es uno de los problemas ambientales que más afecta la salud, y está presente todos los días en la ciudad. Se considera molesto cuando supera los 65 decibeles y dañino sobre los 75. Para dormir bien, el ruido nocturno no debería pasar de los 30.',
      ['De dónde viene', 'El tránsito de vehículos genera cerca del 70% del ruido urbano. Se suman las carreteras, los trenes y los aeropuertos, las industrias, los locales comerciales y las construcciones, además de algunas conductas cotidianas.'],
      ['Qué provoca en las personas', 'Los efectos son físicos, como presión alta, fatiga y pérdida de audición. También son psicológicos, como estrés, insomnio e irritabilidad, y sociales, porque dificulta la comunicación y favorece el aislamiento.'],
      ['Qué provoca en la fauna', 'Los animales silvestres se desorientan, se alimentan peor, abandonan su hábitat y quedan más expuestos a sus depredadores.'],
    ],
  },
  {
    slug: 'dia-del-reciclaje', fecha: '18 de mayo de 2021', foto: 'limpieza3',
    titulo: '17 de mayo, Día del Reciclaje',
    resumen: 'Una columna sobre el valor de los recicladores de base y lo que cada persona puede hacer para apoyarlos.',
    autor: 'Diego Reyes Espinoza, entonces director de la Escuela. Columna publicada en El Insular',
    texto: [
      'El Día Mundial del Reciclaje es una oportunidad para fomentar el hábito de reciclar a toda edad. La columna plantea que la educación es la mejor herramienta para lograrlo, y recuerda que las personas también somos parte del medio ambiente.',
      ['Quienes empezaron antes', 'Los recicladores de base recorren las calles, separan los residuos y los venden para que se vuelvan a usar. Hacían este trabajo mucho antes de que existieran empresas dedicadas a ello.'],
      ['Lo que falta', 'La Ley REP significó un avance, pero no basta. El autor propone reconocer su labor con políticas públicas, un catastro nacional, certificación y pago por el servicio.'],
      ['Cómo ayudar desde la casa', 'Separar los residuos en el origen evita accidentes e infecciones a quienes los recolectan.'],
    ],
  },
  {
    slug: 'regala-verde', fecha: '28 de diciembre de 2020', foto: 'regala',
    titulo: 'Estudiantes concretaron la campaña “Regala Verde”',
    resumen: 'El Centro de Estudiantes llevó regalos y canastas navideñas a las familias del campamento Esperanza.',
    autor: 'Gabriela Quintana R.',
    texto: [
      'El Centro de Estudiantes de Ingeniería Ambiental organizó una campaña solidaria para las familias del campamento Esperanza, cerca de Pelluco, en Puerto Montt. La Dirección de Escuela apoyó la iniciativa.',
      ['La campaña', 'Comenzó el 14 de diciembre de 2020 y se difundió por redes sociales. Los aportes llegaron sobre todo de estudiantes de la carrera y de sus conocidos.'],
      ['La entrega', 'El 23 de diciembre, los estudiantes entregaron regalos, canastas navideñas y mascarillas, con los resguardos sanitarios de la pandemia. En el campamento vivían 26 familias, 56 personas en total.'],
      ['Lo que sigue', 'El Centro de Estudiantes llamó a mantener estas actividades durante todo el año. Para enero de 2021 se anunció una segunda entrega y una olla común.'],
    ],
  },
];

// Agregar `foto: 'archivo.jpg'` (en public/img) cuando el cliente la envíe.
export const director = { nombre: 'Carlos Molinet', cargo: 'Director de la Escuela' };
export const porConfirmar = { nombre: 'Nombre por confirmar', cargo: 'Especialidad' };
