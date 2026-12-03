import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import "./globals.css";
const siteUrl = "https://web-ipet-66.vercel.app";
export const metadata: Metadata = {metadataBase:new URL(siteUrl),title:{default:"IPET 66 Córdoba | Escuela Técnica Dr. José Antonio Balseiro",template:"%s | IPET N.º 66"},description:"Escuela secundaria técnica pública de Córdoba, especializada en Electrónica.",icons:{icon:"/images/colegio/escudo-nuevo.png"},openGraph:{title:"IPET 66 Córdoba | Escuela Técnica Dr. José Antonio Balseiro",description:"Escuela secundaria técnica pública de Córdoba, especializada en Electrónica.",url:siteUrl,siteName:"IPET N.º 66",locale:"es_AR",type:"website"},alternates:{canonical:"/"}};
export const viewport: Viewport = {themeColor:"#10194c"};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="es-AR"><body><a className="skip-link" href="#contenido">Saltar al contenido</a><Header/>{children}<a className="whatsapp-access" href="https://wa.me/5493513715877" target="_blank" rel="noopener noreferrer" aria-label="Escribir al IPET 66 por WhatsApp (abre una nueva pestaña)"><img src="/images/colegio/whatsapp.png" alt=""/><span>WhatsApp</span></a></body></html>}
