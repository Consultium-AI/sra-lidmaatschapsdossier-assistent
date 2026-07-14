"use client";

import Link from "next/link";
import { overigeMedewerkers, uitvoerBestanden } from "@/lib/data";
import { useDemo } from "@/lib/store";
import Reveal from "@/components/Reveal";
import Tick from "@/components/Tick";

function downloadCsv() {
  const kop = ["Voornaam", "Achternaam", "E-mailadres", "Functie", "Titel", "NOB", "Kantoor", "Vestigingsplaats"];
  const rijen = overigeMedewerkers.map((m) =>
    [m.voornaam, [m.tussenvoegsel, m.achternaam].filter(Boolean).join(" "), m.email, m.functie, m.titels, m.nob, m.kantoor, m.vestigingsplaats]
      .map((v) => `"${v}"`)
      .join(";")
  );
  const blob = new Blob([kop.join(";") + "\n" + rijen.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Accounts_import.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function DossierGereed() {
  const demo = useDemo();

  if (!demo.dossierGereed) {
    return (
      <div className="locked rise">
        <div className="title" style={{ marginBottom: 8 }}>
          Nog {demo.openSignalen} aandachtspunt{demo.openSignalen === 1 ? "" : "en"} open
        </div>
        <p className="sub" style={{ maxWidth: 480, margin: "0 auto" }}>
          Het dossier kan worden gereedgemaakt zodra ieder signaal is beoordeeld — afgehandeld of
          opgevraagd bij de aanvrager.
        </p>
        <div style={{ marginTop: 22 }}>
          <Link href="/dossier/aandachtspunten" className="btn">
            Naar de aandachtspunten <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="status-banner">
        <Tick size={18} color="var(--ok)" />
        <span>Gereed voor interne beoordeling — alle signalen zijn beoordeeld.</span>
      </div>

      <div className="section-gap">
        <Reveal as="h2" className="title" delay={0.1}>Uitvoerbestanden</Reveal>
        <p className="sub" style={{ marginTop: 6, maxWidth: 640 }}>
          Vier bestanden, klaargezet voor verwerking of import in het bestaande systeem. Geen
          automatische verzending — de behandelaar bepaalt het vervolg.
        </p>
      </div>

      <div className="file-grid section-gap">
        {uitvoerBestanden.map((f, i) => (
          <div key={f.naam} className="card file-card rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <div className="file-badge">{f.type}</div>
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>{f.naam}</div>
              <p className="small" style={{ margin: "6px 0 10px" }}>{f.omschrijving}</p>
              <ul className="small" style={{ listStyle: "none", display: "grid", gap: 3 }}>
                {f.inhoud.map((r) => (
                  <li key={r} style={{ display: "flex", gap: 7, alignItems: "center" }}>
                    <Tick size={11} delay={0.4 + i * 0.1} color="var(--ok)" /> {r}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 14 }}>
                {f.naam === "Accounts_import.csv" ? (
                  <button className="btn-ghost btn-sm" onClick={downloadCsv}>Downloaden</button>
                ) : (
                  <span className="chip chip-neutral">Klaargezet</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="note section-gap">
        Het controlelog legt vast welke velden automatisch zijn uitgelezen, welke controles zijn
        uitgevoerd en welke wijzigingen de behandelaar heeft gedaan, met datum en gebruiker.
      </p>
    </div>
  );
}
