"use client";

import { useState } from "react";
import { SignaalId, signalen } from "@/lib/data";
import { useDemo } from "@/lib/store";
import Chip from "./Chip";

type Signaal = (typeof signalen)[number];

// Vergelijking voor signaal 3: twee medewerkers met hetzelfde e-mailadres.
function DubbelEmailPanel() {
  return (
    <div className="compare">
      <div className="compare-card is-conflict">
        <div className="label" style={{ marginBottom: 8 }}>Inschrijfformulier · PDF p.3</div>
        <div style={{ fontWeight: 650 }}>Jan van Dijk RA</div>
        <div className="small">Directeur / vennoot · Utrecht</div>
        <div className="mono small" style={{ marginTop: 6 }}>j.vandijk@vandijkpartners.nl</div>
      </div>
      <div className="compare-card is-conflict">
        <div className="label" style={{ marginBottom: 8 }}>Personeelsbestand · Excel rij 14</div>
        <div style={{ fontWeight: 650 }}>Joost van Dijk</div>
        <div className="small">Assistent-accountant · Utrecht</div>
        <div className="mono small" style={{ marginTop: 6 }}>j.vandijk@vandijkpartners.nl</div>
      </div>
    </div>
  );
}

function VestigingPanel() {
  return (
    <div>
      <div className="compare-card" style={{ marginBottom: 12 }}>
        <div className="label" style={{ marginBottom: 8 }}>Medewerker · Excel rij 7</div>
        <div style={{ fontWeight: 650 }}>Sarah El Amrani</div>
        <div className="small">Assistent-accountant · vestigingsplaats: <strong>Amersfoort</strong></div>
      </div>
      <div className="small">
        Opgegeven op het formulier: <strong>Utrecht</strong> (hoofdvestiging) en{" "}
        <strong>Nieuwegein</strong> (nevenvestiging). Amersfoort komt daarin niet voor.
      </div>
    </div>
  );
}

function ClassificatiePanel() {
  return (
    <div>
      <div className="compare">
        <div className="compare-card">
          <div className="label" style={{ marginBottom: 8 }}>Personeelsbestand · Excel rij 9</div>
          <div style={{ fontWeight: 650 }}>Thomas de Groot</div>
          <div className="small">Accountant · Amersfoort · titel: <strong>RA</strong></div>
        </div>
        <div className="compare-card">
          <div className="label" style={{ marginBottom: 8 }}>Inschrijfformulier · PDF p.3</div>
          <div style={{ fontWeight: 650 }}>Lijst RA- en AA-medewerkers</div>
          <div className="small">Thomas de Groot komt in deze lijst <strong>niet</strong> voor.</div>
        </div>
      </div>
      <p className="note" style={{ marginTop: 12 }}>
        Dit is een signaal, geen oordeel. De beoordeling of iemand contributieplichtig is, blijft
        bij SRA.
      </p>
    </div>
  );
}

export default function SignaalCard({ signaal, index }: { signaal: Signaal; index: number }) {
  const demo = useDemo();
  const [open, setOpen] = useState(false);
  const state = demo.signalen[signaal.id];
  const afgehandeld = !!state.afhandeling;

  const besluitKnoppen: Partial<Record<SignaalId, { label: string; besluit: string; thomas?: boolean }[]>> = {
    "dubbel-email": [
      { label: "Corrigeren naar j.g.vandijk@…", besluit: "E-mailadres Joost van Dijk gecorrigeerd naar j.g.vandijk@vandijkpartners.nl" },
    ],
    "vestiging": [
      { label: "Toewijzen aan Utrecht", besluit: "Sarah El Amrani toegewezen aan hoofdvestiging Utrecht" },
    ],
    "classificatie": [
      { label: "Toevoegen als professional", besluit: "Thomas de Groot opgenomen als contributieplichtige professional", thomas: true },
      { label: "Behouden als overige medewerker", besluit: "Thomas de Groot blijft geregistreerd als overige medewerker" },
    ],
  };

  const heeftPanel = signaal.id === "dubbel-email" || signaal.id === "vestiging" || signaal.id === "classificatie";

  return (
    <article
      className={`signal rise ${afgehandeld ? "is-done" : ""}`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="signal-head">
        <div style={{ flex: 1, minWidth: 260 }}>
          <div className="signal-nr">Signaal 0{signaal.nr} · {signaal.bron}</div>
          <h3 className="signal-titel" style={{ marginTop: 4 }}>{signaal.titel}</h3>
          <p className="small" style={{ marginTop: 6, maxWidth: 640 }}>{signaal.omschrijving}</p>
        </div>
        {afgehandeld ? (
          <Chip
            status={state.afhandeling!.wijze === "mail" ? "opgevraagd" : "correct"}
            label={state.afhandeling!.wijze === "mail" ? "Opgevraagd bij aanvrager" : "Afgehandeld"}
            pop
          />
        ) : (
          <Chip status="aandacht" label="Openstaand" />
        )}
      </div>

      {afgehandeld && state.afhandeling!.wijze === "besluit" && (
        <div className="signal-panel">
          <div className="small"><strong>Besluit:</strong> {state.afhandeling!.label}</div>
          <div className="signal-acties">
            <button className="btn-text" onClick={() => demo.herstel(signaal.id)}>Besluit herstellen</button>
          </div>
        </div>
      )}

      {!afgehandeld && (
        <>
          {open && heeftPanel && (
            <div className="signal-panel">
              {signaal.id === "dubbel-email" && <DubbelEmailPanel />}
              {signaal.id === "vestiging" && <VestigingPanel />}
              {signaal.id === "classificatie" && <ClassificatiePanel />}
            </div>
          )}
          <div className="signal-acties">
            {heeftPanel && (
              <button className="btn-ghost btn-sm" onClick={() => setOpen((o) => !o)}>
                {open ? "Details verbergen" : signaal.actie}
              </button>
            )}
            {!heeftPanel && (
              <button className="btn-ghost btn-sm" onClick={demo.openDrawer}>
                {signaal.actie}
              </button>
            )}
            {open &&
              besluitKnoppen[signaal.id]?.map((k) => (
                <button
                  key={k.label}
                  className="btn btn-sm"
                  onClick={() => demo.besluit(signaal.id, k.besluit, { thomasProfessional: k.thomas })}
                >
                  {k.label}
                </button>
              ))}
            {open && heeftPanel && (
              <button className="btn-ghost btn-sm" onClick={demo.openDrawer}>
                Opnemen in opvraagmail
              </button>
            )}
          </div>
        </>
      )}
    </article>
  );
}
