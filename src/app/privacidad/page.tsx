import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { school } from "@/lib/school";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Información sobre el tratamiento de datos en la mesa de entradas digital del IPET 66.",
};

export default function PrivacyPage() {
  return (
    <main id="contenido">
      <section className="page-hero technical-grid">
        <div className="container-narrow">
          <Link className="eyebrow text-accent-light" href="/"><ArrowLeft size={14} /> Volver al inicio</Link>
          <h1 className="display">Privacidad y<br />uso de datos.</h1>
          <p>Información sobre los datos que se registran cuando la mesa de entradas digital está habilitada.</p>
        </div>
      </section>
      <div className="container-narrow legal-page">
        <h2>Qué datos se solicitan</h2>
        <p>El formulario registra nombre y apellido, correo electrónico, motivo de la consulta, vínculo con la institución, mensaje y, de manera opcional, un teléfono de contacto. También se almacenan la fecha de envío, un código de seguimiento y el estado de la solicitud.</p>
        <h2>Para qué se utilizan</h2>
        <p>Los datos se utilizan para registrar, identificar y gestionar la consulta, y para permitir que la persona consultante recupere su estado. No se utilizan para suscripciones comerciales ni para elaborar perfiles publicitarios.</p>
        <h2>Qué información no debés enviar</h2>
        <p>No incluyas en el mensaje números de documento, credenciales, información de salud, datos bancarios ni copias de documentación personal. Si un trámite requiere esos datos, Secretaría indicará el canal adecuado para presentarlos.</p>
        <h2>Cómo funciona el seguimiento</h2>
        <p>Para ver una solicitud se exige el código completo y el mismo correo electrónico utilizado al enviarla. No existe un listado público de consultas. Conservá el código de manera privada, ya que forma parte de esta verificación.</p>
        <h2>Alcance del registro</h2>
        <p>Enviar una consulta no formaliza una inscripción, no reserva una vacante y no sustituye un trámite presencial. El estado “Recibida” confirma que el registro fue almacenado; no implica resolución ni aceptación de un pedido administrativo.</p>
        <h2>Consultas sobre tus datos</h2>
        <p>Para solicitar corrección o información sobre los datos registrados, podés comunicarte con la institución al <a className="underline" href={school.phoneHref}>{school.phoneDisplay}</a> o acercarte a {school.address}. La verificación de identidad puede ser necesaria antes de modificar información.</p>
        <Link className="button-dark mt-10" href="/#consultas">Volver a la mesa de entradas</Link>
      </div>
      <Footer />
    </main>
  );
}
