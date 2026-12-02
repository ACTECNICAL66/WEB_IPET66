"use client";

import Link from "next/link";
import { ArrowRight, Award, MapPin, School, Target } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { credits, heroFacts, school } from "@/lib/school";
import { Logo } from "@/components/Logo";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.05 });
      gsap.from(".hero-title .hero-line", {
        yPercent: 105, duration: 1.1, stagger: 0.12, ease: "power4.out", delay: 0.12,
      });
      gsap.from(".hero-lead", { y: 18, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.45 });
      gsap.from(".hero-actions > *", { y: 14, opacity: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", delay: 0.55 });
      gsap.from(".hero-facts > *", { y: 16, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.7 });
      gsap.from(".hero-card", {
        y: 42, opacity: 0, duration: 1.05, ease: "power3.out", delay: 0.3,
        onComplete() { gsap.set(".hero-card", { clearProps: "transform" }); },
      });
      gsap.from(".hero-card-media img", { scale: 1.12, duration: 1.3, ease: "power3.out", delay: 0.45 });
      gsap.from(".hero-card-badge", { scale: 0.4, opacity: 0, rotate: -12, duration: 1, ease: "back.out(1.7)", delay: 0.8 });
      gsap.from(".photo-band img", { scale: 1.1, yPercent: -5, duration: 0.9, ease: "power2.out", delay: 0.7 });
      gsap.from(".band-caption > *", { y: 12, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 1.05 });

      gsap.to(".hero-title", {
        yPercent: -8, letterSpacing: "-0.005em", ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "70% top", scrub: 0.9 },
      });
      gsap.to(".hero-facts", {
        yPercent: -22, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
      });
      gsap.to(".hero-card", {
        yPercent: -18, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }, element);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero on-dark" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-site hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Instituto Provincial de Educación Técnica · Córdoba</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span>Formando técnicos</span></span>
            <span className="hero-line"><span>en <em>Electrónica</em></span></span>
            <span className="hero-line"><span>desde 1967.</span></span>
          </h1>
          <p className="hero-lead">
            Somos una escuela secundaria pública pionera: la primera institución en enseñar
            electrónica en Córdoba. Acompañamos a nuestros estudiantes a comprender la ciencia,
            dominar la tecnología y construir su futuro con rigor y compromiso.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="#propuesta">
              Conocé la propuesta <ArrowRight size={16} />
            </Link>
            <Link className="button-ghost" href="/?tipo=Ingreso#consultas">
              Consultar por el ingreso <ArrowRight size={16} />
            </Link>
          </div>
          <dl className="hero-facts">
            {heroFacts.map((fact) => (
              <div className="hero-fact" key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="hero-card" aria-label="Título, sede y datos de la orientación">
          <div className="hero-card-media">
            <img
              src="/images/colegio/sede-frente.jpg"
              alt="Frente de la sede del IPET 66, una casa de 1930 en la av. Hipólito Yrigoyen 258"
              width={1200}
              height={1200}
              fetchPriority="high"
            />
            <span className="hero-media-overlay" aria-hidden="true" />
          </div>
          <span className="hero-card-badge" aria-hidden="true">
            <Logo animate={true} className="logo-wrap--hero" />
          </span>
          <div className="hero-card-body">
            <span className="hero-card-tag">Título de nivel secundario técnico</span>
            <h2>Técnico en Electrónica</h2>
            <ul className="hero-card-list">
              <li><School size={16} aria-hidden="true" /> <span>Siete años de formación, de 1.º a 7.º año.</span></li>
              <li><Target size={16} aria-hidden="true" /> <span>Orientación en producción de bienes y servicios.</span></li>
              <li><Award size={16} aria-hidden="true" /> <span>Reconocida por su trayectoria en la comunidad cordobesa.</span></li>
            </ul>
            <p className="photo-caption">
              <span>Sede · {school.address}</span>
              <span className="credit">{credits.inspeccion}</span>
            </p>
          </div>
        </aside>
      </div>

      <figure className="photo-band">
        <img
          src="/images/colegio/fachada.jpg"
          alt="Vista de la fachada del IPET 66 en la av. Hipólito Yrigoyen 258, Nueva Córdoba"
          width={1840}
          height={382}
        />
        <figcaption className="container-site band-caption">
          <strong><MapPin size={13} aria-hidden="true" /> {school.address} · {school.neighborhood}</strong>
          <span>Fachada de la escuela · {credits.inspeccion}</span>
        </figcaption>
      </figure>
    </section>
  );
}
