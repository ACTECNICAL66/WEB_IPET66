import { ArrowUpRight, BookOpen, Cpu, MessageCircle, Calculator, Cloud, WifiOff } from "lucide-react";

const tools = [
  { icon: Calculator, title: "Calculadoras y circuitos", text: "Herramientas para practicar la ley de Ohm, calcular potencia, interpretar resistencias, convertir unidades y analizar disipación térmica." },
  { icon: Cpu, title: "Componentes y diagramas", text: "Una base para consultar componentes, pines, simbología y circuitos integrados mientras armás un proyecto o repasás una práctica." },
  { icon: BookOpen, title: "Biblioteca técnica", text: "Libros, apuntes, manuales y hojas de datos para ampliar lo visto en clase y buscar información técnica." },
  { icon: MessageCircle, title: "NEXUS AI · beta", text: "Un asistente para plantear dudas de electrónica teórica y práctica. Usá sus respuestas como orientación y comprobá los resultados." },
  { icon: Cloud, title: "Historial y datos guardados", text: "La plataforma ofrece guardar y sincronizar cálculos y conversaciones en la nube; consultá las opciones y condiciones al ingresar." },
  { icon: WifiOff, title: "Acceso sin conexión", text: "ChipLabs se presenta como aplicación web progresiva y ofrece acceso al panel sin internet; la disponibilidad puede variar según la función." },
];
export function ChipLabs() {
  return <section id="chiplabs" className="new-section chip-labs"><div className="new-container">
    <div className="chip-labs-head"><div><div className="overline"><span className="red-square"/> RECURSOS PARA ESTUDIANTES</div><h2>Una herramienta para<br/><em>seguir explorando.</em></h2></div><p>Estudiar, consultar y experimentar también puede continuar fuera del aula. Conocé una plataforma de electrónica pensada para acompañarte.</p></div>
    <div className="chip-labs-spotlight"><div className="chip-labs-intro"><span className="chip-labs-label">PLATAFORMA PARA ELECTRÓNICA</span><h3>Chip Laboratory 66<span>.</span></h3><p>Una web para resolver ejercicios, explorar componentes y encontrar recursos técnicos que te ayuden a estudiar y a desarrollar tus proyectos.</p><a href="https://chiplabs66.pages.dev/" target="_blank" rel="noopener noreferrer" className="chip-labs-button">Visitar ChipLabs <ArrowUpRight size={18}/></a><div className="chip-labs-credit"><span>UN PROYECTO DE</span><strong>Alejandro Cantón</strong><p>Estudiante del IPET 66, junto al Centro de Estudiantes.</p></div></div>
    <figure className="chip-labs-preview"><a href="https://chiplabs66.pages.dev/" target="_blank" rel="noopener noreferrer" aria-label="Visitar la web Chip Laboratory 66 (abre en una nueva pestaña)"><img src="/images/colegio/chiplabs-vista.jpg" alt="Vista de la página de inicio de Chip Laboratory 66 y sus herramientas para electrónica" loading="lazy"/></a><figcaption>Vista de Chip Laboratory 66 · <a href="https://chiplabs66.pages.dev/" target="_blank" rel="noopener noreferrer">Abrir la plataforma ↗</a></figcaption></figure></div>
    <div className="chip-labs-features"><div className="chip-labs-features-title"><span>¿QUÉ PODÉS ENCONTRAR?</span><h3>Recursos para estudiar<br/>y poner manos a la obra.</h3></div><div className="chip-labs-tools">{tools.map(({icon:Icon,title,text})=><article key={title}><Icon size={22} aria-hidden="true"/><div><h4>{title}</h4><p>{text}</p></div></article>)}</div></div>
    <p className="chip-labs-note">ChipLabs es un sitio externo. Algunas funciones pueden requerir una cuenta. Revisá sus condiciones de privacidad y verificá los resultados, especialmente las respuestas del asistente y los cálculos.</p>
  </div></section>;
}
