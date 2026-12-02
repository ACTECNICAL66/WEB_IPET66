"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const steps = [
  {
    kicker: "Paso 01 · Comprender",
    title: "Aprender a mirar antes de medir.",
    text: "Todo empieza con una pregunta. En las clases de matemática, física y tecnología se construyen las ideas que permiten anticipar cómo se va a comportar un circuito antes de conectarlo.",
    tags: ["Física", "Matemática", "Tecnología"],
  },
  {
    kicker: "Paso 02 · Practicar",
    title: "Medir, armar y volver a intentarlo.",
    text: "En el taller, el esquema se convierte en un prototipo. Medir cada etapa, detectar el error y corregirlo forma parte del mismo aprendizaje que lograr que el circuito funcione.",
    tags: ["Laboratorio", "Medición", "Seguridad"],
  },
  {
    kicker: "Paso 03 · Proyectar",
    title: "Compartir lo aprendido con la comunidad.",
    text: "Los últimos años reúnen todo en proyectos que integran sensores, sistemas y producción. Ferias de ciencias, olimpíadas de electrónica y actividades institucionales permiten mostrar ese trabajo.",
    tags: ["Proyectos", "Ferias y olimpíadas", "Trabajo en equipo"],
  },
];

export function LearningJourney() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % steps.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + steps.length - 1) % steps.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = steps.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const current = steps[active];

  return (
    <div className="journey-grid">
      <div className="journey-list" role="tablist" aria-label="Etapas del aprendizaje" aria-orientation="vertical">
        {steps.map((step, index) => (
          <button
            key={step.kicker}
            ref={(node) => { tabs.current[index] = node; }}
            id={`journey-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="journey-panel"
            tabIndex={active === index ? 0 : -1}
            className={`journey-item ${active === index ? "is-active" : ""}`}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="journey-num">0{index + 1}</span>
            <span>
              <span className="journey-kicker">{step.kicker}</span>
              <span className="journey-title">{step.title}</span>
              <span className="journey-desc">{step.text}</span>
              <span className="journey-tags">{step.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        className="journey-media"
        id="journey-panel"
        role="tabpanel"
        aria-labelledby={`journey-tab-${active}`}
      >
        <div className="journey-focus">
          <div className="journey-focus-top"><span>RECORRIDO DE APRENDIZAJE</span><span>0{active + 1} / 03</span></div>
          <div className="journey-focus-body"><span>EN ESTA ETAPA</span><h3>{current.kicker.split(" · ")[1]}</h3><p>{current.title}</p></div>
          <div className="journey-focus-bottom"><span>ÁREAS RELACIONADAS</span><ul>{current.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
        </div>
      </div>
    </div>
  );
}
