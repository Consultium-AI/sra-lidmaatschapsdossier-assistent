"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Reveal from "@/components/Reveal";
import Tick from "@/components/Tick";
import ProcessingOverlay from "@/components/ProcessingOverlay";

type Vak = {
  nr: string;
  titel: string;
  toelichting: string;
  bestand: string;
  type: "PDF" | "XLSX";
  grootte: string;
};

const vakken: Vak[] = [
  {
    nr: "1",
    titel: "Inschrijfformulier lidmaatschap",
    toelichting: "Het ondertekende PDF-formulier met organisatie-, contact- en medewerkersgegevens.",
    bestand: "Inschrijfformulier_Van_Dijk_Partners.pdf",
    type: "PDF",
    grootte: "412 kB",
  },
  {
    nr: "2",
    titel: "Overige personeelsleden",
    toelichting: "Het Excelbestand met medewerkers die toegang tot de SRA-website moeten krijgen.",
    bestand: "Personeelsleden_Van_Dijk_Partners.xlsx",
    type: "XLSX",
    grootte: "96 kB",
  },
];

export default function NieuweAanvraag() {
  const router = useRouter();
  const [gevuld, setGevuld] = useState<boolean[]>([false, false]);
  const [verwerken, setVerwerken] = useState(false);

  const allesGevuld = gevuld.every(Boolean);

  return (
    <div className="shell page" style={{ maxWidth: 880 }}>
      <Reveal className="label">Stap 1 van 2 — documenten aanleveren</Reveal>
      <Reveal as="h1" className="display" delay={0.07}>
        Nieuwe lidmaatschapsaanvraag
      </Reveal>
      <Reveal as="p" className="sub" delay={0.14}>
        Voeg het inschrijfformulier en het personeelsbestand toe. De assistent leest beide
        documenten uit en stelt één gecontroleerd dossier samen.
      </Reveal>

      <div className="line-draw" style={{ margin: "26px 0" }} />

      <div className="upload-grid">
        {vakken.map((vak, i) => (
          <button
            key={vak.nr}
            type="button"
            className={`dropzone rise ${gevuld[i] ? "is-filled" : ""}`}
            style={{ "--i": i + 2 } as React.CSSProperties}
            onClick={() => setGevuld((g) => g.map((v, j) => (j === i ? true : v)))}
            aria-label={gevuld[i] ? `${vak.bestand} toegevoegd` : `Voeg ${vak.titel} toe`}
          >
            <div className="doc-icon">{vak.type}</div>
            <div className="label" style={{ marginBottom: 6 }}>{vak.nr}. {vak.titel}</div>
            {gevuld[i] ? (
              <div className="file-arrive">
                <div className="mono" style={{ fontSize: 13, fontWeight: 500, wordBreak: "break-all" }}>
                  {vak.bestand}
                </div>
                <div className="small" style={{ display: "flex", gap: 6, alignItems: "center", justifyContent: "center", marginTop: 6 }}>
                  <Tick size={13} delay={0.15} color="var(--ok)" /> {vak.grootte} · ontvangen
                </div>
              </div>
            ) : (
              <div className="small">{vak.toelichting}<br /><strong style={{ color: "var(--ink)" }}>Klik om toe te voegen</strong></div>
            )}
          </button>
        ))}
      </div>

      <div className="card rise" style={{ marginTop: 14, "--i": 4 } as React.CSSProperties}>
        <ul className="note" style={{ listStyle: "none", display: "grid", gap: 4 }}>
          <li>— Verwerking vindt alleen plaats voor deze conceptdemo.</li>
          <li>— Fictieve gegevens.</li>
          <li>— Geen koppeling met bestaande SRA-systemen.</li>
        </ul>
      </div>

      <div className="rise" style={{ marginTop: 26, "--i": 5 } as React.CSSProperties}>
        <button className="btn" disabled={!allesGevuld} onClick={() => setVerwerken(true)}>
          Documenten verwerken <span className="arrow">→</span>
        </button>
        {!allesGevuld && (
          <p className="note" style={{ marginTop: 10 }}>
            Voeg beide documenten toe om de verwerking te starten.
          </p>
        )}
      </div>

      {verwerken && <ProcessingOverlay onDone={() => router.push("/dossier")} />}
    </div>
  );
}
