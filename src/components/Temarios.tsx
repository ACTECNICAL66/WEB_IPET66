"use client";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import courses from "@/lib/temarios.json";

const normalize = (value:string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function Temarios() {
  const [year, setYear] = useState(1);
  const [query, setQuery] = useState("");
  const current = courses.find(course => course.year === year)!;
  const results = current.files.filter(file => normalize(file.name).includes(normalize(query.trim())));
  return <section id="temarios" className="new-section temarios-section"><div className="new-container">
    <div className="overline"><span className="red-square"/> MATERIAS Y PROGRAMAS</div>
    <div className="restored-heading"><h2>El recorrido,<br/><em>año por año.</em></h2><p>Elegí tu curso y abrí el programa de cada materia para consultar sus temas. Los documentos provienen de la carpeta compartida por la escuela.</p></div>
    <div className="temarios-notice">Los archivos corresponden a distintos ciclos lectivos. Confirmá con tus docentes cuál es el programa vigente para tu curso y división.</div>
    <div className="temarios-shell"><div className="temarios-top"><div><span className="temarios-eyebrow">SELECCIONÁ UN CURSO</span><h3>Programas por año</h3></div><a href="https://drive.google.com/drive/folders/1-6nLbjkYsCSefo85nWQhNg1xp-RMb2bu" target="_blank" rel="noopener noreferrer">Abrir carpeta completa <ArrowUpRight size={16}/></a></div>
    <div className="temarios-years" role="group" aria-label="Seleccionar año">{courses.map(course=><button type="button" key={course.year} aria-pressed={year===course.year} className={year===course.year?"is-selected":""} onClick={()=>{setYear(course.year);setQuery("")}}>{course.year}.º <span>año</span></button>)}</div>
    <div className="temarios-results-head"><div><h4>{year}.º año</h4><p aria-live="polite">{results.length} {results.length===1?"archivo":"archivos"} {query?"encontrados":"en la lista"}</p></div><label className="temarios-search"><Search size={17} aria-hidden="true"/><span className="sr-only">Buscar programa por nombre</span><input type="search" placeholder="Buscar materia o archivo" value={query} onChange={event=>setQuery(event.target.value)}/></label></div>
    {results.length ? <ul className="temarios-files">{results.map(file=><li key={file.url}><div><span>{file.format === "PDF" ? "PDF" : "DOCUMENTO"}</span><strong>{file.name}</strong></div><a href={file.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${file.name} en Google Drive (nueva pestaña)`}>Ver programa <ArrowUpRight size={16}/></a></li>)}</ul> : <p className="temarios-empty">No encontramos archivos con ese nombre en este año. Probá otra búsqueda o consultá la carpeta completa.</p>}
    <div className="temarios-foot"><span>La lista es una referencia de los archivos encontrados; los temas están dentro de cada programa.</span><a href={current.folder} target="_blank" rel="noopener noreferrer">Ver carpeta de {year}.º año <ArrowUpRight size={15}/></a></div></div>
    <p className="temarios-source">La lista de esta página no se actualiza automáticamente. Para ver archivos nuevos o cambios, abrí la carpeta de Drive. El acceso a cada archivo depende de los permisos de su propietario.</p>
  </div></section>
}
