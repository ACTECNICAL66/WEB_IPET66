"use client";

import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, Copy, LoaderCircle, MapPin, Phone } from "lucide-react";
import { FormEvent, useRef, useState, type KeyboardEvent } from "react";
import { school } from "@/lib/school";

type TrackingResult = {
  code: string;
  category: string;
  fullName: string;
  profile: string;
  message: string;
  status: string;
  createdAt: string;
};

export function InquiryCenter({ initialCategory = "Ingreso", disabled = false }: { initialCategory?: string; disabled?: boolean }) {
  const [tab, setTab] = useState<"new" | "track">("new");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [tracking, setTracking] = useState<TrackingResult | null>(null);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json() as { code?: string; error?: string };
      if (!response.ok || !data.code) throw new Error(data.error || "No pudimos enviar la consulta.");
      setCode(data.code);
      setSubmittedEmail(String(payload.email || ""));
      form.reset();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  async function trackInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setTracking(null);
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/solicitudes/seguimiento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json() as { inquiry?: TrackingResult; error?: string };
      if (!response.ok || !data.inquiry) throw new Error(data.error || "No pudimos recuperar la solicitud.");
      setTracking(data.inquiry);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("No pudimos copiar automáticamente. Seleccioná el código y copialo manualmente.");
    }
  }

  const switchTab = (next: "new" | "track") => {
    setTab(next);
    setError("");
    setTracking(null);
  };

  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : 1 - index;
    switchTab(next === 0 ? "new" : "track"); tabRefs.current[next]?.focus();
  }

  return (
    <div className="inquiry-shell">
      <div className="inquiry-intro">
        <span className="eyebrow text-accent-light">Estamos para orientarte</span>
        <h3>{disabled ? "Comunicate con Secretaría." : "Tu consulta queda registrada."}</h3>
        <p>{disabled ? "Por el momento, este canal digital no está habilitado. Podés consultar por teléfono o correo electrónico." : "Completá los datos y guardá el código que vas a recibir. Podrás consultar el estado usando ese código y el mismo correo electrónico."}</p>
        <p>Esta vía registra pedidos de información. No reemplaza una inscripción, no reserva vacantes y no sustituye los trámites que requieran documentación presencial.</p>
        <div className="inquiry-contact">
          <a href={school.phoneHref}><Phone />{school.phoneDisplay}</a>
          <span><MapPin />{school.address}</span>
        </div>
      </div>
      <div className="inquiry-main">
        <div className="inquiry-tabs" role="tablist" aria-label="Opciones de la mesa de entradas">
          <button ref={(node) => {tabRefs.current[0]=node}} id="inquiry-tab-new" tabIndex={tab === "new" ? 0 : -1} onKeyDown={(e)=>tabKey(e,0)} aria-controls="inquiry-panel" type="button" role="tab" aria-selected={tab === "new"} className={`inquiry-tab ${tab === "new" ? "is-active" : ""}`} onClick={() => switchTab("new")}>Nueva consulta</button>
          <button ref={(node) => {tabRefs.current[1]=node}} id="inquiry-tab-track" tabIndex={tab === "track" ? 0 : -1} onKeyDown={(e)=>tabKey(e,1)} aria-controls="inquiry-panel" type="button" role="tab" aria-selected={tab === "track"} className={`inquiry-tab ${tab === "track" ? "is-active" : ""}`} onClick={() => switchTab("track")}>Seguir solicitud</button>
        </div>

        <div role="tabpanel" id="inquiry-panel" aria-labelledby={`inquiry-tab-${tab}`}>
        {tab === "new" && !code && (
          <form className="inquiry-form" onSubmit={submitInquiry}>
            <div className="form-field">
              <label htmlFor="category">Motivo</label>
              <select id="category" name="category" defaultValue={initialCategory} required>
                <option value="Ingreso">Ingreso y cambio de escuela</option>
                <option value="Estudiantes">Estudiantes y familias</option>
                <option value="Egresados">Egresados y documentación</option>
                <option value="Institucional">Instituciones y empresas</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="profile">Vínculo con la escuela</label>
              <select id="profile" name="profile" defaultValue="Familiar" required>
                <option>Estudiante</option><option>Familiar</option><option>Egresado/a</option><option>Docente</option><option>Institución</option><option>Otro</option>
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="fullName">Nombre y apellido</label>
              <input id="fullName" name="fullName" autoComplete="name" minLength={3} maxLength={120} placeholder="¿Cómo te llamás?" required />
            </div>
            <div className="form-field">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={180} placeholder="nombre@correo.com" required />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Teléfono (opcional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Código de área + número" />
            </div>
            <div className="form-field full">
              <label htmlFor="message">Consulta</label>
              <textarea id="message" name="message" minLength={20} maxLength={1500} placeholder="Incluí la información que ayude a orientar tu consulta." required />
            </div>
            <div className="honeypot" aria-hidden="true"><label htmlFor="website">No completar</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
            <p className="form-note">Al enviar, aceptás que estos datos se utilicen únicamente para gestionar tu consulta. Leé la <Link href="/privacidad">información de privacidad</Link>.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">
              <button className="button-primary" type="submit" disabled={loading || disabled}>
                {loading ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}{loading ? "Registrando…" : disabled ? "Canal no habilitado" : "Registrar consulta"}
              </button>
            </div>
          </form>
        )}

        {tab === "new" && code && (
          <div className="inquiry-success" role="status">
            <div className="success-icon"><Check size={25} /></div>
            <h3>Consulta registrada</h3>
            <p>Guardá este código. Lo necesitarás junto con tu correo electrónico para consultar el estado de la solicitud.</p>
            <div className="tracking-code"><strong>{code}</strong><button type="button" onClick={copyCode}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copiado" : "Copiar código"}</button></div>
            <p>Estado inicial: <strong className="text-white">Recibida</strong>. El registro no implica asignación de vacante ni confirmación de un trámite.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="button-primary" type="button" onClick={() => { setTab("track"); setError(""); }}>Consultar estado <ArrowUpRight /></button>
              <button className="button-ghost" type="button" onClick={() => { setCode(""); setError(""); }}>Nueva consulta</button>
            </div>
          </div>
        )}

        {tab === "track" && (
          <div>
            <form className="inquiry-form" onSubmit={trackInquiry}>
              <div className="form-field full">
                <label htmlFor="tracking-code">Código de seguimiento</label>
                <input id="tracking-code" name="code" defaultValue={code} placeholder="IP66-XXXXXXXX" pattern="IP66-[A-Fa-f0-9]{8}" maxLength={12} autoCapitalize="characters" required />
              </div>
              <div className="form-field full">
                <label htmlFor="tracking-email">Correo usado en la consulta</label>
                <input id="tracking-email" name="email" type="email" defaultValue={submittedEmail} autoComplete="email" placeholder="nombre@correo.com" required />
              </div>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-actions"><button className="button-primary" type="submit" disabled={loading || disabled}>{loading ? <LoaderCircle className="animate-spin" /> : <CheckCircle2 />}{loading ? "Buscando…" : disabled ? "Canal no habilitado" : "Ver estado"}</button></div>
            </form>
            {tracking && (
              <div className="status-result mt-7" role="status">
                <div className="status-row"><span>Solicitud</span><strong>{tracking.code}</strong></div>
                <div className="status-row"><span>Estado</span><strong className="status-badge">{tracking.status}</strong></div>
                <div className="status-row"><span>Motivo</span><strong>{tracking.category}</strong></div>
                <div className="status-row"><span>Nombre</span><strong>{tracking.fullName}</strong></div>
                <div className="status-row"><span>Fecha de registro</span><strong>{new Date(tracking.createdAt).toLocaleString("es-AR", { dateStyle: "long", timeStyle: "short" })}</strong></div>
                <div className="status-row"><span>Consulta</span><strong>{tracking.message}</strong></div>
              </div>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
