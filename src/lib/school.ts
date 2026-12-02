export const school = {
  shortName: "IPET N.º 66",
  name: "IPET N.º 66 «Dr. José Antonio Balseiro»",
  orientation: "Técnico en Electrónica",
  code: "EE0310420",
  address: "Av. Hipólito Yrigoyen 258",
  neighborhood: "Nueva Córdoba",
  city: "Córdoba, Argentina",
  postalCode: "X5000",
  phoneDisplay: "0351 433-2330",
  phoneHref: "tel:+543514332330",
  email: "ipet66oficial@gmail.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=IPET+66+Dr+Jose+Antonio+Balseiro+Hipolito+Yrigoyen+258+Cordoba",
};

/** Fotografías del establecimiento y de su barrio. */
export const images = {
  sede: "/images/colegio/sede-frente.jpg",
  fachada: "/images/colegio/fachada.jpg",
  entrada: "/images/colegio/fachada-entrada.jpg",
  taller: "/images/colegio/taller.jpg",
  estudiantes: "/images/colegio/estudiantes.jpg",
  salida: "/images/colegio/salida-educativa.jpg",
  acto: "/images/colegio/acto-institucional.jpg",
  avenida: "/images/barrio/avenida-yrigoyen.jpg",
  casona: "/images/barrio/casona-nueva-cordoba.jpg",
};

/** Fotografías ilustrativas de laboratorio, sin corresponder al establecimiento. */
export const labImages = {
  lab: "/images/taller/osciloscopios.jpg",
  pcb: "/images/taller/pcb-manos.jpg",
  soldadura: "/images/taller/soldadura.jpg",
  banco: "/images/taller/banco-trabajo.jpg",
};

export const credits = {
  archivo: "Archivo IPET 66",
  inspeccion: "Inspección Técnica Zona I · 2017",
  commons: "Wikimedia Commons · 2010",
  commonsAv: "Wikimedia Commons · 2009",
  ilustrativa: "Imagen ilustrativa",
};

export const heroFacts = [
  { value: "1967", label: "Año de fundación de la escuela" },
  { value: "N.º 1", label: "Primera institución en enseñar electrónica en Córdoba" },
  { value: "50+", label: "Barrios y localidades de origen de nuestros estudiantes" },
  { value: "7", label: "Años de formación, de 1.º a 7.º año" },
];

export const timeline = [
  { year: "1930", text: "Se construye la casa que hoy es sede de la escuela." },
  { year: "1967", text: "Fundación del IPET 66, la primera institución en enseñar electrónica en Córdoba." },
  { year: "2002", text: "Se levantan tres laboratorios en forma vertical para ampliar el área técnica." },
  { year: "Hoy", text: "Estudiantes de más de 50 barrios y localidades se forman como técnicos en electrónica." },
];

export const quotes = {
  vision: {
    text: "Estar entre las mejores escuelas de nivel medio del país por su trabajo docente y trayectoria, al ser la primera institución en enseñar electrónica en Córdoba.",
    source: "Proyecto institucional · Visión",
  },
  directivo: {
    text: "Seguir luchando día a día por el tan ansiado objetivo de seguir formando técnicos con un gran valor humano y un sólido perfil académico.",
    source: "Mensaje del equipo directivo",
  },
};

export const gallery = [
  {
    src: images.sede,
    alt: "Frente de la sede del IPET 66 en la av. Hipólito Yrigoyen 258",
    caption: "La sede: una casa de 1930",
    credit: credits.inspeccion,
    className: "g-a",
  },
  {
    src: images.estudiantes,
    alt: "Grupo de estudiantes del IPET 66 en una actividad académica",
    caption: "Estudiantes en una actividad académica",
    credit: credits.archivo,
    className: "g-b",
  },
  {
    src: images.taller,
    alt: "Estudiante trabajando con instrumentos en el taller",
    caption: "Trabajo práctico en el área técnica",
    credit: credits.archivo,
    className: "g-c",
  },
  {
    src: images.entrada,
    alt: "Detalle de la entrada con el nombre IPET N.º 66",
    caption: "Detalle de la entrada",
    credit: credits.archivo,
    className: "g-d",
  },
  {
    src: images.acto,
    alt: "Estudiantes del IPET 66 durante una actividad institucional",
    caption: "Una actividad institucional en la escuela",
    credit: credits.archivo,
    className: "g-e",
  },
];

export const identity = {
  mission:
    "Formar técnicos en Electrónica con un sólido perfil académico y gran valor humano, capaces de continuar estudios superiores o insertarse en el mundo laboral, con compromiso social y ambiental.",
  vision:
    "Ser una de las mejores escuelas de nivel medio del país por nuestro trabajo docente y nuestra trayectoria, formando estudiantes emprendedores, con capacidad de autoaprendizaje y decisión para superarse académicamente.",
  values: ["Respeto", "Ética", "Compromiso", "Participación social", "Vida en democracia", "Cuidado del ambiente"],
};

export const academicStages = [
  {
    id: "basico",
    years: "1.º a 3.º año",
    label: "Ciclo básico",
    title: "Bases científicas y primeros acercamientos al taller.",
    description:
      "La formación general convive con los primeros espacios tecnológicos. Los estudiantes desarrollan hábitos de estudio, lecturas técnicas y un trabajo seguro con las herramientas.",
    subjects: [
      "Lengua y Literatura",
      "Matemática",
      "Ciencias Naturales",
      "Ciencias Sociales",
      "Lengua Extranjera",
      "Educación Física",
      "Tecnología y representación técnica",
      "Prácticas de taller",
    ],
    skills: ["Hábitos de estudio", "Lectura de consignas técnicas", "Uso seguro de herramientas"],
  },
  {
    id: "orientado",
    years: "4.º y 5.º año",
    label: "Ciclo orientado",
    title: "La electricidad y los circuitos como lenguaje.",
    description:
      "Física y matemática se articulan con circuitos, mediciones e instrumentos. Analizar, ensayar y documentar pasan a ser parte de la rutina de aprendizaje.",
    subjects: [
      "Física",
      "Matemática",
      "Química",
      "Electrotecnia",
      "Circuitos eléctricos",
      "Instrumentos de medición",
      "Informática aplicada",
      "Proyecto tecnológico",
    ],
    skills: ["Interpretación de esquemas", "Medición de magnitudes", "Diagnóstico de fallas"],
  },
  {
    id: "tecnico",
    years: "6.º y 7.º año",
    label: "Profundización técnica",
    title: "Diseñar, integrar y poner a prueba soluciones.",
    description:
      "La electrónica analógica y digital se integra en proyectos de mayor complejidad, con criterios de seguridad, documentación técnica y evaluación de resultados.",
    subjects: [
      "Electrónica analógica",
      "Electrónica digital",
      "Sistemas de control",
      "Microcontroladores",
      "Instalaciones y seguridad",
      "Laboratorio de mediciones",
      "Prácticas profesionalizantes",
      "Proyecto final",
    ],
    skills: ["Diseño de prototipos", "Programación de sistemas", "Documentación y defensa técnica"],
  },
];

export const challenges = [
  {
    number: "01",
    title: "Semáforo con temporización",
    area: "Electrónica digital",
    description: "Diseñar la lógica de estados y tiempos de una secuencia de luces, montarla y verificar su funcionamiento.",
    concepts: ["Lógica digital", "Temporización", "Verificación"],
  },
  {
    number: "02",
    title: "Fuente de alimentación regulada",
    area: "Electrónica analógica",
    description: "Transformar y estabilizar una tensión continua, midiendo el comportamiento de cada etapa del circuito.",
    concepts: ["Tensión y corriente", "Regulación", "Medición"],
  },
  {
    number: "03",
    title: "Monitor ambiental con sensores",
    area: "Sistemas electrónicos",
    description: "Leer variables del entorno con sensores, procesar los datos y mostrarlos en una pantalla.",
    concepts: ["Sensores", "Procesamiento", "Programación"],
  },
  {
    number: "04",
    title: "Alarma por proximidad",
    area: "Proyecto integrador",
    description: "Integrar detección, control y señalización en un prototipo documentado y puesto a prueba.",
    concepts: ["Detección", "Control", "Documentación"],
  },
];

/** Actividades y proyectos que el proyecto institucional describe de la vida de la escuela. */
export const schoolLife = [
  {
    tag: "Sábados",
    title: "Tutorías de electrónica y matemática",
    text: "Clases de apoyo los días sábados para acompañar el cursado de los espacios más exigentes.",
  },
  {
    tag: "Competencias",
    title: "Olimpíadas de electrónica y ferias de ciencias",
    text: "Participación en encuentros científicos y olimpíadas donde los proyectos se ponen a prueba con otras escuelas.",
  },
  {
    tag: "Proyecto de viajes",
    title: "Salidas y viajes educativos",
    text: "Recorridas que conectan lo aprendido en el aula con paisajes, industrias y problemáticas reales.",
  },
  {
    tag: "Talleres",
    title: "Centro de Actividades Juveniles",
    text: "Actividades extracurriculares abiertas a la comunidad, como guitarra, ajedrez y tenis de mesa.",
  },
  {
    tag: "Comunidad",
    title: "Cooperadora escolar y Centro de Ex alumnos",
    text: "Instancias que sostienen la vida institucional y mantienen vivo el vínculo con quienes egresaron.",
  },
  {
    tag: "Vinculación",
    title: "El barrio como extensión del aula",
    text: "Museos, espacios de exposición y plazas del entorno se integran como recursos pedagógicos.",
  },
];

/** Recursos que la propia escuela publica para estudiantes y familias. */
export const resources = [
  { title: "Programas y planificaciones", text: "Documentación ordenada por curso para el seguimiento de las materias." },
  { title: "Recursos didácticos", text: "Material de apoyo para las clases y los trabajos prácticos." },
  { title: "Primeros auxilios y RCP", text: "Manual de primeros auxilios y reanimación cardiopulmonar básica." },
  { title: "Secretaría", text: "Información administrativa y horarios de atención al público." },
];

export const services = [
  {
    title: "Ingreso y cambio de escuela",
    tag: "Familias",
    description:
      "Consultas sobre vacantes, inscripción y documentación para ingresar a primer año o llegar desde otra escuela.",
    action: "Consultar por el ingreso",
    category: "Ingreso",
  },
  {
    title: "Estudiantes y familias",
    tag: "Comunidad educativa",
    description:
      "Orientación sobre la vida académica, las áreas de la escuela y el acompañamiento durante el cursado.",
    action: "Escribir a la escuela",
    category: "Estudiantes",
  },
  {
    title: "Egresados y documentación",
    tag: "Egresados",
    description:
      "Consultas sobre certificados, analíticos y otros trámites. La entrega se coordina con Secretaría.",
    action: "Consultar documentación",
    category: "Egresados",
  },
  {
    title: "Propuestas de vinculación",
    tag: "Instituciones y empresas",
    description:
      "Propuestas de articulación educativa, visitas y actividades relacionadas con la formación técnica.",
    action: "Presentar una propuesta",
    category: "Institucional",
  },
];

export const faqs = [
  {
    question: "¿Qué título se obtiene al egresar?",
    answer:
      "El título es Técnico en Electrónica, correspondiente a la educación secundaria técnica. La orientación declarada por la institución es Producción de bienes y servicios.",
  },
  {
    question: "¿Cuántos años dura la carrera?",
    answer:
      "Siete años, de 1.º a 7.º año. Los primeros años reúnen la formación de base y después se avanza hacia los espacios específicos de la electrónica.",
  },
  {
    question: "¿La escuela es pública?",
    answer:
      "Sí. Es un establecimiento de gestión pública de la Provincia de Córdoba, con código de establecimiento EE0310420, ubicado en el barrio Nueva Córdoba.",
  },
  {
    question: "¿Hace falta saber electrónica para ingresar?",
    answer:
      "No. El recorrido empieza desde las bases. Lo que ayuda es la curiosidad por comprender cómo funcionan las cosas y las ganas de trabajar en equipo.",
  },
  {
    question: "¿Desde qué lugares vienen los estudiantes?",
    answer:
      "Por su ubicación, la escuela recibe estudiantes de más de cincuenta barrios y localidades cercanas, como Malagueño, Mendiolaza y Malvinas Argentinas.",
  },
  {
    question: "¿La consulta por la web equivale a una inscripción?",
    answer:
      "No. Cuando está habilitada, la mesa de entradas digital permite registrar una consulta y obtener un código de seguimiento. La consulta no reserva vacantes ni reemplaza la presentación de documentación.",
  },
  {
    question: "¿Dónde puedo confirmar fechas y requisitos?",
    answer:
      "Comunicate con la institución por teléfono o correo. Los períodos y los canales de inscripción pueden cambiar cada ciclo lectivo.",
  },
];

export const admissionSteps = [
  {
    number: "01",
    title: "Informarse",
    text: "Revisá la propuesta educativa y consultá el procedimiento vigente: fechas, criterios y canales pueden cambiar cada ciclo lectivo.",
  },
  {
    number: "02",
    title: "Consultar el caso",
    text: "Indicá si se trata de ingreso a 1.º año o de un cambio de escuela, con el año de cursado y la institución de origen.",
  },
  {
    number: "03",
    title: "Preparar la documentación",
    text: "Secretaría informa qué constancias y formularios corresponden en cada situación.",
  },
  {
    number: "04",
    title: "Formalizar la inscripción",
    text: "La inscripción se completa únicamente por el canal oficial que indique la escuela o el sistema provincial.",
  },
];
