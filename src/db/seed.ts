import { db } from "@/db";
import { news } from "@/db/schema";
import { images, labImages } from "@/lib/school";

export const articles = [
  {
    slug: "una-casa-de-1930-historia-del-ipet-66",
    title: "Una casa de 1930: la historia de una escuela pionera",
    excerpt:
      "El IPET N.º 66 fue fundado en 1967 para enseñar electrónica. Su sede, una antigua vivienda de Nueva Córdoba, guarda más de nueve décadas de historia.",
    category: "Historia",
    image: images.sede,
    readTime: 5,
    featured: true,
    publishedAt: new Date("2026-03-02T12:00:00-03:00"),
    content: `En pleno barrio de Nueva Córdoba se levanta una casa construida en 1930. Fue pensada como vivienda, pero con el tiempo sus habitaciones se transformaron en aulas y sus patios, en lugares de encuentro de generaciones de estudiantes.

La escuela que hoy ocupa ese edificio nació en 1967 con una apuesta específica: enseñar electrónica. Según el proyecto institucional, se trató de la primera institución en hacerlo en la provincia de Córdoba, en una época en que esa especialidad se vislumbraba con grandes posibilidades de desarrollo en el país.

Desde entonces, el establecimiento formó técnicos en electrónica que continuaron estudios universitarios o se insertaron en el mundo laboral. Con los años sumó prestigio y reconocimiento en la comunidad cordobesa, y recibió estudiantes de decenas de barrios y localidades cercanas.

El edificio acompañó ese crecimiento con distintas modificaciones. En 2002 se construyeron tres laboratorios en forma vertical, una respuesta original a la falta de espacio en un terreno urbano acotado, que permitió ampliar el área técnica sin perder los patios descubiertos.

Conocer esta historia ayuda a entender el presente: una escuela pública que combina formación científica, taller y vida estudiantil, y que sigue revisando su proyecto para responder a las necesidades de cada generación.`,
  },
  {
    slug: "guia-para-ingresar-a-la-escuela-tecnica",
    title: "Ingresar a la escuela técnica: una guía para decidir en familia",
    excerpt:
      "Qué conviene conocer antes de iniciar una consulta: orientación, recorrido, documentación y acompañamiento.",
    category: "Ingreso",
    image: images.salida,
    readTime: 5,
    featured: true,
    publishedAt: new Date("2026-02-18T12:00:00-03:00"),
    content: `Elegir una escuela secundaria implica imaginar un recorrido de varios años. En una institución técnica, esa decisión también incluye conocer cómo se aprende en los talleres, qué lugar ocupa la tecnología y qué oportunidades abre la orientación.

Antes de comenzar un trámite, recomendamos revisar en familia tres preguntas: qué intereses tiene el estudiante, cómo es la organización del recorrido y qué información necesita para atravesar el ingreso sin incertidumbre.

La orientación en Electrónica integra formación general, ciencia, matemática y espacios técnicos. No hace falta llegar con experiencia previa: sí ayuda la curiosidad por comprender, probar y revisar lo que no funciona.

El calendario, los requisitos y los canales de inscripción pueden actualizarse cada ciclo lectivo. Por eso, este sitio no presupone fechas ni vacantes. Cuando está habilitada, la mesa de entradas permite dejar una consulta y obtener un código de seguimiento; la inscripción se completa por el canal oficial informado por la escuela.

Para un cambio de escuela, conviene indicar en la consulta el año que cursa el estudiante y la orientación de origen. Esa información permite orientar mejor la respuesta, aunque la equivalencia de espacios curriculares y la disponibilidad de vacantes siempre requieren evaluación institucional.`,
  },
  {
    slug: "que-se-aprende-en-electronica",
    title: "¿Qué se aprende en Electrónica? Mucho más que armar circuitos",
    excerpt:
      "Medir, interpretar, programar y documentar: las capacidades que conectan el aula con el mundo tecnológico.",
    category: "Propuesta",
    image: labImages.lab,
    readTime: 6,
    featured: true,
    publishedAt: new Date("2026-02-10T12:00:00-03:00"),
    content: `Un circuito terminado es apenas la parte visible de un proceso. Detrás hay lectura de símbolos, cálculos, selección de componentes, mediciones y decisiones que necesitan ser explicadas.

La formación en Electrónica articula conocimientos científicos con prácticas de laboratorio. Comprender la tensión, la corriente y la resistencia permite anticipar comportamientos; usar un instrumento permite contrastar esa predicción con evidencia.

A medida que avanza el recorrido, aparecen sistemas analógicos y digitales, sensores, actuadores y programación. El desafío deja de ser solamente hacer que algo funcione: también importa encontrar fallas, registrar cambios y mejorar una solución.

Documentar es otra capacidad central. Un esquema claro, una tabla de valores y una explicación del procedimiento permiten que otra persona comprenda y reproduzca el trabajo. Esa mirada conecta la escuela con los ambientes profesionales y con los estudios superiores.

Las salidas no se reducen a un único oficio. La base técnica puede continuar en carreras de ingeniería, tecnicaturas, formación profesional y actividades vinculadas con mantenimiento, automatización, comunicaciones y desarrollo tecnológico.`,
  },
  {
    slug: "del-esquema-al-prototipo",
    title: "Del esquema al prototipo: cómo se piensa un proyecto en taller",
    excerpt:
      "Un recorrido por las etapas que transforman una consigna en una solución que se puede probar y mejorar.",
    category: "Taller",
    image: labImages.pcb,
    readTime: 4,
    featured: false,
    publishedAt: new Date("2026-01-28T12:00:00-03:00"),
    content: `Todo proyecto empieza con una pregunta concreta. Qué debe hacer el sistema, en qué condiciones va a funcionar y cómo sabremos si cumple su objetivo son definiciones que orientan el trabajo antes de conectar el primer componente.

Después llega el esquema. Representar las conexiones ayuda a distribuir tareas, detectar errores y conversar con precisión. El cálculo y la selección de componentes evitan que el armado se convierta en una sucesión de intentos sin criterio.

En el banco de trabajo, el prototipo se construye por partes. Medir etapas intermedias suele ser más útil que esperar al final: permite aislar problemas y comprender dónde cambió el comportamiento esperado.

La puesta a prueba no es un trámite final. Es una fuente de información para ajustar valores, revisar conexiones o reformular el diseño. El error, cuando se analiza, se transforma en conocimiento técnico.

El cierre incluye ordenar el espacio, registrar resultados y comunicar el proceso. Una defensa breve del proyecto permite poner en palabras las decisiones tomadas y reconocer qué mejoraría el equipo en una próxima versión.`,
  },
  {
    slug: "seguridad-en-el-laboratorio",
    title: "Seguridad en el laboratorio: hábitos que también enseñan",
    excerpt:
      "Orden, verificación y trabajo en equipo como parte inseparable de la formación técnica.",
    category: "Taller",
    image: labImages.soldadura,
    readTime: 4,
    featured: false,
    publishedAt: new Date("2026-01-15T12:00:00-03:00"),
    content: `La seguridad no es una lista ajena al contenido técnico. Es una forma de trabajar que protege a las personas, cuida los equipos y mejora la calidad de cada experiencia.

Antes de energizar un circuito se revisan conexiones, valores y estado de los conductores. La verificación cruzada entre compañeros introduce una segunda mirada y ayuda a detectar detalles que pueden pasar inadvertidos.

Los instrumentos también requieren criterio. Seleccionar la magnitud y la escala adecuadas, identificar los bornes y comprender qué se está midiendo evita errores y lecturas engañosas.

El orden del banco facilita concentrarse. Herramientas disponibles, cables identificados y residuos separados hacen que el procedimiento sea más claro y que el cierre forme parte del proyecto.

Cada actividad práctica debe desarrollarse según las indicaciones docentes y los protocolos de la institución. Ante una duda, detenerse y consultar es una decisión técnica responsable.`,
  },
  {
    slug: "jose-antonio-balseiro-ciencia-publica",
    title: "José Antonio Balseiro: ciencia con vocación pública",
    excerpt:
      "El físico cordobés que da nombre a la escuela y su legado en la formación científica argentina.",
    category: "Historia",
    image: labImages.banco,
    readTime: 5,
    featured: false,
    publishedAt: new Date("2025-12-12T12:00:00-03:00"),
    content: `José Antonio Balseiro nació en Córdoba en 1919 y se doctoró en Física en la Universidad Nacional de La Plata. Su trayectoria quedó ligada al desarrollo de la investigación y la formación científica en el país.

Fue el primer director del Instituto de Física de Bariloche. Tras su muerte en 1962, el instituto adoptó su nombre y hoy se lo conoce como Instituto Balseiro, en reconocimiento a su papel en la construcción de una comunidad científica argentina.

Su historia expresa una convicción que también interpela a la educación técnica: el conocimiento crece cuando se investigan problemas, se comparten métodos y se forman nuevas generaciones.

Llevar su nombre es una oportunidad para acercar la historia de la ciencia argentina al presente de la escuela. No como un homenaje inmóvil, sino como una pregunta activa sobre el valor de aprender, experimentar y poner el conocimiento al servicio de la sociedad.

La física, la electrónica y la tecnología tienen detrás personas, instituciones y decisiones colectivas. Recuperar esa dimensión histórica permite comprender que cada laboratorio es también un espacio de construcción de futuro.`,
  },
  {
    slug: "despues-del-titulo-tecnico",
    title: "Después del título técnico: continuidad de estudios y mundo del trabajo",
    excerpt:
      "Una orientación amplia para pensar los próximos pasos sin reducirlos a una única salida.",
    category: "Orientación",
    image: images.estudiantes,
    readTime: 5,
    featured: false,
    publishedAt: new Date("2025-11-25T12:00:00-03:00"),
    content: `El título técnico reúne una base de conocimientos generales y capacidades específicas. Esa combinación permite proyectar distintos caminos, que no son excluyentes ni tienen por qué decidirse de inmediato.

Continuar estudiando es una posibilidad. Las carreras de ingeniería, las tecnicaturas y otras propuestas tecnológicas pueden profundizar intereses surgidos en el taller. Las materias de formación general sostienen esa continuidad junto con los espacios técnicos.

El mundo del trabajo es otro recorrido posible. La electrónica se vincula con diagnóstico, mantenimiento, soporte, producción, control y automatización. Los requisitos concretos dependen de cada puesto y de la normativa aplicable.

También existe el aprendizaje independiente: armar un portfolio de proyectos, conservar documentación y explicar el proceso de resolución ayuda a mostrar capacidades más allá de una lista de contenidos.

La orientación vocacional acompaña estas decisiones. Conversar con docentes, egresados y profesionales, conocer propuestas y reconocer intereses propios permite construir un próximo paso más informado.`,
  },
];

export async function ensureContentSeeded() {
  await db.insert(news).values(articles).onConflictDoNothing({ target: news.slug });
}
