"use client";

import { useEffect, useState } from "react";
import { mailRegels, useDemo } from "@/lib/store";

function bouwMail(regels: string[]) {
  return `Geachte heer Van Dijk,

Dank voor het toesturen van de documenten voor de lidmaatschapsaanvraag. Bij de controle ontbreken nog de volgende gegevens:

${regels.map((r) => `– ${r};`).join("\n")}

Na ontvangst kunnen wij het dossier verder in behandeling nemen.

Met vriendelijke groet,

Team Vereniging & Relatiemanagement
SRA`;
}

export default function MailDrawer() {
  const demo = useDemo();
  const [gekopieerd, setGekopieerd] = useState(false);

  useEffect(() => {
    if (!demo.drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && demo.closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [demo, demo.drawerOpen]);

  if (!demo.drawerOpen) return null;

  const regels = mailRegels(demo.signalen).map((s) => s.mailregel);
  const body = bouwMail(regels);
  const onderwerp = "Aanvullende informatie lidmaatschapsaanvraag";

  const kopieer = async () => {
    try {
      await navigator.clipboard.writeText(`Onderwerp: ${onderwerp}\n\n${body}`);
      setGekopieerd(true);
      setTimeout(() => setGekopieerd(false), 1800);
    } catch {}
  };

  const download = () => {
    const blob = new Blob([`Onderwerp: ${onderwerp}\n\n${body}`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Opvraagmail_Van_Dijk_Partners.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="backdrop" onClick={demo.closeDrawer} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Conceptmail ontbrekende gegevens">
        <div className="drawer-head">
          <div>
            <div className="label" style={{ marginBottom: 6 }}>Conceptmail — automatisch opgesteld</div>
            <div className="title" style={{ fontSize: 20 }}>Ontbrekende gegevens opvragen</div>
          </div>
          <button className="btn-ghost btn-sm" onClick={demo.closeDrawer} aria-label="Sluiten">
            Sluiten
          </button>
        </div>
        <div className="drawer-body">
          <div className="mail-veld stagger-item" style={{ "--i": 0 } as React.CSSProperties}><span className="k">Aan</span><span className="mono">j.vandijk@vandijkpartners.nl</span></div>
          <div className="mail-veld stagger-item" style={{ "--i": 1 } as React.CSSProperties}><span className="k">Onderwerp</span><strong>{onderwerp}</strong></div>
          <p className="mail-body stagger-item" style={{ "--i": 2 } as React.CSSProperties}>{body}</p>
          {demo.mailVerzonden && (
            <p className="note" style={{ marginTop: 18 }}>
              Deze mail is gemarkeerd als verzonden. De bijbehorende aandachtspunten staan op
              ‘Opgevraagd bij aanvrager’.
            </p>
          )}
        </div>
        <div className="drawer-foot">
          <button className="btn-ghost" onClick={kopieer}>{gekopieerd ? "Gekopieerd ✓" : "Kopiëren"}</button>
          <button className="btn-ghost" onClick={download}>Downloaden als tekst</button>
          <button className="btn" onClick={demo.markeerVerzonden} disabled={demo.mailVerzonden || regels.length === 0}>
            {demo.mailVerzonden ? "Gemarkeerd als verzonden" : "Markeren als verzonden"}
          </button>
        </div>
      </aside>
    </>
  );
}
