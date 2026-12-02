const photos = [
  {file:"01.jpg", alt:"Fachada del IPET N.º 66 en Nueva Córdoba", caption:"Fachada de la escuela"},
  {file:"03.avif", alt:"Actividad institucional del IPET N.º 66", caption:"Actividad institucional"},
  {file:"04.jpg", alt:"Estudiantes del IPET N.º 66 en una visita institucional a CONAE", caption:"Visita institucional a CONAE"},
  ...Array.from({length:14}, (_, i) => ({file:`${String(i+5).padStart(2,"0")}.jpg`, alt:`Imagen de la galería institucional ${i+3}`, caption:`Comunidad IPET 66 · ${String(i+3).padStart(2,"0")}`})),
  {file:"02.jpg", alt:"Retrato publicado en la página compartida como Francesco Tamburini", caption:"Francesco Tamburini · imagen publicada en la página compartida"},
];
function Photos({items}:{items:typeof photos}) {return <div className="school-gallery-grid">{items.map(photo=><figure key={photo.file}><img src={`/images/galeria/${photo.file}`} alt={photo.alt} loading="lazy"/><figcaption>{photo.caption}</figcaption></figure>)}</div>}
export function SchoolGallery(){return <section id="galeria" className="new-section school-gallery"><div className="new-container"><div className="overline"><span className="red-square"/> IMÁGENES DE LA COMUNIDAD</div><div className="restored-heading"><h2>Momentos que<br/><em>nos encuentran.</em></h2><p>Una mirada a la escuela y a las actividades compartidas por su comunidad.</p></div><Photos items={photos.slice(0,6)}/><details className="gallery-more"><summary>Ver todas las fotografías <span aria-hidden="true">↓</span></summary><Photos items={photos.slice(6)}/></details><p className="gallery-source">Fotografías incorporadas desde la <a href="https://white-crow-885154.hostingersite.com/" target="_blank" rel="noreferrer">página compartida ↗</a></p></div></section>}
