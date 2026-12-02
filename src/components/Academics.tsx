"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { academicStages } from "@/lib/school";

export function Academics() {
  const [active, setActive] = useState(0);
  const stage = academicStages[active];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % academicStages.length;
    else if (event.key === "ArrowLeft") next = (index + academicStages.length - 1) % academicStages.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = academicStages.length - 1;
    else return;
    event.preventDefault(); setActive(next); tabs.current[next]?.focus();
  }

  return (
    <div>
      <div className="stage-tabs" role="tablist" aria-label="Etapas del recorrido académico">
        {academicStages.map((item, index) => (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            ref={(node) => { tabs.current[index] = node; }}
            tabIndex={index === active ? 0 : -1}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`stage-tab ${index === active ? "is-active" : ""}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="academic-panel"
            onClick={() => setActive(index)}
          >
            <span>{item.years}</span>
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>
      <div
        className="stage-panel"
        id="academic-panel"
        role="tabpanel"
        aria-labelledby={`tab-${stage.id}`}
      >
        <div className="stage-visual stage-summary">
          <div className="stage-summary-top"><span>IPET 66 / FORMACIÓN</span><span>ETAPA 0{active + 1}</span></div>
          <div className="stage-summary-main"><span className="stage-summary-year">{stage.years}</span><strong>{stage.label}</strong><p>Un recorrido que articula formación general y aprendizaje técnico.</p></div>
          <div className="stage-summary-focus"><span>CAPACIDADES A DESARROLLAR</span><ul>{stage.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        </div>
        <div className="stage-content" key={stage.id}>
          <span className="eyebrow text-accent-light">Espacios de formación</span>
          <h3>{stage.title}</h3>
          <p>{stage.description}</p>
          <ul className="subject-list">
            {stage.subjects.map((subject) => <li key={subject}>{subject}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
