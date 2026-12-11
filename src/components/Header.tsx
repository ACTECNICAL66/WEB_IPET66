"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const groups = [
  { label:"Institución", links:[{href:"/#escuela",label:"Nuestra escuela"},{href:"/#identidad",label:"Misión y visión"},{href:"/#balseiro",label:"José Antonio Balseiro"}] },
  { label:"Formación", links:[{href:"/#propuesta",label:"Propuesta educativa"},{href:"/#temarios",label:"Materias y temarios"},{href:"/#chiplabs",label:"ChipLabs para estudiantes"},{href:"/#recorrido",label:"Recorrido de aprendizaje"},{href:"/#taller",label:"Talleres y proyectos"}] },
  { label:"Comunidad", links:[{href:"/#vida",label:"Vida escolar"},{href:"/#galeria",label:"Galería de fotos"},{href:"/#ingreso",label:"Ingreso"},{href:"/#tramites",label:"Trámites y servicios"}] },
];
export function Brand() { return <span className="new-brand"><img src="/images/colegio/escudo-nuevo.png" width="45" height="62" alt="Escudo del IPET 66"/><span><strong>IPET N.º 66</strong><small>Dr. José Antonio Balseiro</small></span></span> }
export function Header() {
  const [mobile,setMobile] = useState(false);
  const [active,setActive] = useState<number|null>(null);
  const header=useRef<HTMLElement>(null);
  useEffect(()=>{function key(e:KeyboardEvent){if(e.key==="Escape"){setActive(null);setMobile(false)}}function outside(e:MouseEvent){if(!header.current?.contains(e.target as Node))setActive(null)}document.addEventListener("keydown",key);document.addEventListener("mousedown",outside);return()=>{document.removeEventListener("keydown",key);document.removeEventListener("mousedown",outside)}},[]);
  const close=()=>{setMobile(false);setActive(null)};
  return <header ref={header} className="new-header"><div className="new-top"><div className="new-container"><span>EDUCACIÓN TÉCNICA PÚBLICA <i/> CÓRDOBA</span><div className="top-contact"><a className="top-phone" href="tel:+543514332330">Secretaría &nbsp; 0351 433-2330</a><a className="top-instagram" href="https://www.instagram.com/ipet66.balseiro/" target="_blank" rel="noopener noreferrer" aria-label="Instagram del IPET 66 (abre una nueva pestaña)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> @ipet66.balseiro</a></div></div></div><div className="new-container new-nav"><Link href="/" onClick={close} aria-label="IPET 66, inicio"><Brand/></Link>
    <nav className="desktop-groups" aria-label="Navegación principal">{groups.map((group,i)=><div className="nav-group" key={group.label}><button type="button" aria-expanded={active===i} aria-controls={`nav-group-${i}`} onClick={()=>setActive(active===i?null:i)}>{group.label}<ChevronDown size={14}/></button><div id={`nav-group-${i}`} className="nav-dropdown" hidden={active!==i}>{group.links.map(link=><Link onClick={close} key={link.href} href={link.href}>{link.label}<ArrowUpRight size={14}/></Link>)}</div></div>)}<Link href="/novedades" onClick={close}>Novedades</Link><Link href="/#contacto" onClick={close}>Contacto</Link><Link href="/#consultas" className="new-nav-cta" onClick={close}>Mesa de entradas <ArrowUpRight size={16}/></Link></nav>
    <button className="new-menu" onClick={()=>setMobile(!mobile)} aria-label={mobile ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobile} aria-controls="mobile-navigation">{mobile ? <X/> : <Menu/>}</button>
    </div><nav id="mobile-navigation" className="mobile-navigation" aria-label="Navegación móvil" hidden={!mobile}><div className="mobile-navigation-inner">{groups.map(group=><div key={group.label}><strong>{group.label}</strong>{group.links.map(link=><Link onClick={close} key={link.href} href={link.href}>{link.label}</Link>)}</div>)}<div><strong>Más información</strong><Link href="/novedades" onClick={close}>Novedades</Link><Link href="/#contacto" onClick={close}>Contacto</Link><Link href="/#consultas" onClick={close}>Mesa de entradas</Link></div></div></nav></header>
}
