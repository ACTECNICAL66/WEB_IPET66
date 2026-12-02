import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import "./globals.css";
export const metadata: Metadata = {title:{default:"IPET N.º 66 Dr. José Antonio Balseiro | Córdoba",template:"%s | IPET N.º 66"},description:"Escuela secundaria técnica pública de Córdoba, especializada en Electrónica.",icons:{icon:"/images/colegio/escudo-nuevo.png"}};
export const viewport: Viewport = {themeColor:"#10194c"};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="es-AR"><body><a className="skip-link" href="#contenido">Saltar al contenido</a><Header/>{children}<a className="whatsapp-access" href="https://wa.me/5493513715877" target="_blank" rel="noopener noreferrer" aria-label="Escribir al IPET 66 por WhatsApp (abre una nueva pestaña)"><img src="/images/colegio/whatsapp.png" alt=""/><span>WhatsApp</span></a></body></html>}
