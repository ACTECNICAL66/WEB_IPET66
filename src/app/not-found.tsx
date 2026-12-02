import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="contenido" className="not-found on-dark">
      <div className="container-narrow">
        <span className="eyebrow">Error 404</span>
        <h1 className="display">No encontramos esta página.</h1>
        <p>
          Es posible que el enlace esté incompleto o que el contenido haya cambiado de lugar.
          Volvamos a un punto conocido.
        </p>
        <Link className="button-primary" href="/">
          <ArrowLeft /> Volver al inicio
        </Link>
      </div>
    </main>
  );
}
