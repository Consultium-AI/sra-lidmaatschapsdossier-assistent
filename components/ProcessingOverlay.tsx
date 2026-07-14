"use client";

import { useEffect, useState } from "react";
import { verwerkStappen } from "@/lib/data";
import Tick from "./Tick";

const STAP_MS = 560;

// Het signatuurmoment van de demo: een donker verwerkingsscherm
// waarin de vijf controles zich één voor één aftekenen.
export default function ProcessingOverlay({ onDone }: { onDone: () => void }) {
  const [stap, setStap] = useState(0); // aantal afgeronde stappen
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (stap < verwerkStappen.length) {
      const t = setTimeout(() => setStap((s) => s + 1), STAP_MS);
      return () => clearTimeout(t);
    }
    const hold = setTimeout(() => setLeaving(true), 450);
    return () => clearTimeout(hold);
  }, [stap]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, 500);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  const pct = Math.round((stap / verwerkStappen.length) * 100);

  return (
    <div className={`processing ${leaving ? "is-leaving" : ""}`} role="status" aria-live="polite">
      <div className="proc-inner">
        <div className="mask">
          <span className="mask-in label proc-label">Van Dijk &amp; Partners Accountants B.V.</span>
        </div>
        <h2 className="mask">
          <span className="mask-in proc-title" style={{ "--d": "0.08s" } as React.CSSProperties}>
            Dossier wordt samengesteld
          </span>
        </h2>
        <ol>
          {verwerkStappen.map((s, i) => {
            const done = i < stap;
            const active = i === stap;
            return (
              <li
                key={s}
                className={`proc-step ${done ? "is-done" : ""} ${active ? "is-active" : ""}`}
              >
                <span className="idx">0{i + 1}</span>
                <span style={{ flex: 1 }}>{s}</span>
                {done && <Tick size={16} delay={0.05} />}
                {active && <span className="proc-spinner" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
        <div className="proc-bar">
          <div className="proc-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
