"use client";

import { useDemo } from "@/lib/store";
import Tick from "./Tick";

// De dossierrail: vier vaste stappen, het vinkjesmotief tekent de voortgang.
export default function ProgressSteps() {
  const { dossierGereed } = useDemo();

  const stappen = [
    { naam: "Documenten ontvangen", done: true },
    { naam: "Gegevens uitgelezen", done: true },
    { naam: dossierGereed ? "Validatie afgerond" : "Validatie actief", done: dossierGereed, active: !dossierGereed },
    { naam: "Gereedmaken dossier", done: false, active: dossierGereed },
  ];

  return (
    <div className="rail rise" style={{ "--i": 2 } as React.CSSProperties}>
      {stappen.map((s, i) => (
        <div
          key={s.naam}
          className={`rail-step ${s.done ? "is-done" : ""} ${s.active ? "is-active" : ""}`}
        >
          <span className="idx">0{i + 1}</span>
          <span style={{ flex: 1 }}>{s.naam}</span>
          {s.done && <Tick size={15} delay={0.3 + i * 0.12} color="var(--ok)" />}
          {s.active && <span className="pulse-dot" aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}
