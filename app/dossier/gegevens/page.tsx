"use client";

import { useState } from "react";
import {
  contactpersonen,
  organisatieVelden,
  overigeMedewerkers,
  overigeMedewerkersTotaal,
  professionals,
  thomas,
  vestigingen,
  Status,
} from "@/lib/data";
import { useDemo } from "@/lib/store";
import Chip from "@/components/Chip";

const tabs = ["Organisatie", "Vestigingen", "Professionals", "Overige medewerkers", "Contactpersonen"] as const;
type Tab = (typeof tabs)[number];

function Potlood({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button className="btn-text" onClick={onClick} aria-label={label} title={label} style={{ border: "none", fontSize: 14 }}>
      ✎
    </button>
  );
}

function statusNa(status: Status, opgevraagd: boolean): Status {
  return status !== "correct" && opgevraagd ? "opgevraagd" : status;
}

export default function Gegevenscontrole() {
  const demo = useDemo();
  const [tab, setTab] = useState<Tab>("Organisatie");
  const [correcties, setCorrecties] = useState<Record<string, string>>({});
  const [bewerk, setBewerk] = useState<string | null>(null);
  const [concept, setConcept] = useState("");

  const complianceOpgevraagd = demo.signalen["compliance"].afhandeling?.wijze === "mail";
  const datumOpgevraagd = demo.signalen["datum"].afhandeling?.wijze === "mail";
  const emailBesluit = demo.signalen["dubbel-email"].afhandeling;
  const vestigingBesluit = demo.signalen["vestiging"].afhandeling;
  const classificatieBesluit = demo.signalen["classificatie"].afhandeling;

  const startBewerken = (veld: string, huidig: string) => {
    setBewerk(veld);
    setConcept(correcties[veld] ?? (huidig === "—" ? "" : huidig));
  };
  const bewaarCorrectie = (veld: string) => {
    setCorrecties((c) => ({ ...c, [veld]: concept }));
    setBewerk(null);
  };

  return (
    <div>
      <p className="sub" style={{ maxWidth: 680 }}>
        Ieder veld toont zijn bron in het aangeleverde document. Correcties die u hier maakt,
        worden vastgelegd in het controlelog.
      </p>

      <nav className="tabs section-gap" aria-label="Gegevenscategorieën">
        {tabs.map((t) => (
          <button key={t} className={`tab ${tab === t ? "is-active" : ""}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>

      <div className="section-gap" key={tab}>
        {tab === "Organisatie" && (
          <div className="tbl-wrap rise">
            <table className="tbl">
              <thead>
                <tr><th>Veld</th><th>Waarde</th><th>Bron</th><th>Status</th><th aria-hidden="true"></th></tr>
              </thead>
              <tbody>
                {organisatieVelden.map((v, ri) => {
                  const opgevraagd =
                    (v.veld === "Compliance officer" && complianceOpgevraagd) ||
                    (v.veld === "Datum ondertekening" && datumOpgevraagd);
                  const waarde = correcties[v.veld] ?? v.waarde;
                  const gecorrigeerd = correcties[v.veld] !== undefined;
                  return (
                    <tr key={v.veld} className="row-rise" style={{ "--i": ri } as React.CSSProperties}>
                      <td style={{ fontWeight: 600 }}>{v.veld}</td>
                      <td className={/KvK|Omzet|FTE|Medewerkers|e-mail|Telefoon/i.test(v.veld) ? "mono" : ""}>
                        {bewerk === v.veld ? (
                          <span style={{ display: "inline-flex", gap: 8 }}>
                            <input
                              autoFocus
                              value={concept}
                              onChange={(e) => setConcept(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && bewaarCorrectie(v.veld)}
                              style={{ font: "inherit", padding: "4px 8px", border: "1px solid var(--hairline)", borderRadius: 6 }}
                            />
                            <button className="btn btn-sm" onClick={() => bewaarCorrectie(v.veld)}>Bewaren</button>
                          </span>
                        ) : (
                          waarde || "—"
                        )}
                      </td>
                      <td className="small">{v.bron}</td>
                      <td>
                        {gecorrigeerd ? (
                          <Chip status="correct" label="Handmatig gecorrigeerd" pop />
                        ) : (
                          <Chip status={statusNa(v.status, opgevraagd)} />
                        )}
                      </td>
                      <td className="num">
                        <Potlood onClick={() => startBewerken(v.veld, waarde)} label={`${v.veld} corrigeren`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {tab === "Vestigingen" && (
          <div className="tbl-wrap rise">
            <table className="tbl">
              <thead>
                <tr><th>Plaats</th><th>Type</th><th>Adres / herkomst</th><th className="num">Medewerkers</th><th>Bron</th><th>Status</th></tr>
              </thead>
              <tbody>
                {vestigingen.map((v, ri) => {
                  const isAmersfoort = v.plaats === "Amersfoort";
                  const afgehandeld = isAmersfoort && vestigingBesluit;
                  return (
                    <tr key={v.plaats} className="row-rise" style={{ "--i": ri } as React.CSSProperties}>
                      <td style={{ fontWeight: 600 }}>{v.plaats}</td>
                      <td>{v.type}</td>
                      <td className="small">{v.adres}</td>
                      <td className="num mono">{v.medewerkers}</td>
                      <td className="small">{v.bron}</td>
                      <td>
                        {afgehandeld ? (
                          <Chip
                            status={vestigingBesluit!.wijze === "mail" ? "opgevraagd" : "correct"}
                            label={vestigingBesluit!.wijze === "mail" ? "Opgevraagd" : "Afgehandeld"}
                            pop
                          />
                        ) : (
                          <Chip status={v.status} />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {tab === "Professionals" && (
          <div className="tbl-wrap rise">
            <table className="tbl">
              <thead>
                <tr><th>Naam</th><th>Titel</th><th>Functie</th><th>Vestiging</th><th>E-mailadres</th><th>Bron</th><th>Classificatie</th><th>Status</th></tr>
              </thead>
              <tbody>
                {professionals.map((p, ri) => (
                  <tr key={p.naam} className="row-rise" style={{ "--i": ri } as React.CSSProperties}>
                    <td style={{ fontWeight: 600 }}>{p.naam}</td>
                    <td>{p.titel}</td>
                    <td>{p.functie}</td>
                    <td>{p.vestiging}</td>
                    <td className="mono">{p.email}</td>
                    <td className="small">{p.bron}</td>
                    <td className="small">{p.classificatie}</td>
                    <td><Chip status={p.status} /></td>
                  </tr>
                ))}
                <tr className="row-rise" style={{ "--i": professionals.length } as React.CSSProperties}>
                  <td style={{ fontWeight: 600 }}>{thomas.naam}</td>
                  <td>{thomas.titel}</td>
                  <td>{thomas.functie}</td>
                  <td>{thomas.vestiging}</td>
                  <td className="mono">{thomas.email}</td>
                  <td className="small">{thomas.bron}</td>
                  <td className="small">
                    {classificatieBesluit
                      ? demo.thomasProfessional
                        ? "Contributieplichtig"
                        : classificatieBesluit.wijze === "mail"
                          ? "Te bevestigen door aanvrager"
                          : "Overige medewerker"
                      : "Te bepalen"}
                  </td>
                  <td>
                    {classificatieBesluit ? (
                      <Chip
                        status={classificatieBesluit.wijze === "mail" ? "opgevraagd" : "correct"}
                        label={classificatieBesluit.wijze === "mail" ? "Opgevraagd" : "Afgehandeld"}
                        pop
                      />
                    ) : (
                      <Chip status="aandacht" label="Controleren" />
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "Overige medewerkers" && (
          <>
            <div className="tbl-wrap rise">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Aanhef</th><th>Voorletters</th><th>Voornaam</th><th>Tussenvoegsel</th><th>Achternaam</th>
                    <th>E-mailadres</th><th>Functie</th><th>Titels</th><th>NOB-lid</th><th>Vestigingsplaats</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {overigeMedewerkers.map((m, ri) => {
                    const isJoost = m.voornaam === "Joost";
                    const isSarah = m.voornaam === "Sarah";
                    const isThomas = m.voornaam === "Thomas";
                    const besluit = isJoost ? emailBesluit : isSarah ? vestigingBesluit : isThomas ? classificatieBesluit : null;
                    const email = isJoost && besluit?.wijze === "besluit" ? "j.g.vandijk@vandijkpartners.nl" : m.email;
                    const plaats = isSarah && besluit?.wijze === "besluit" ? "Utrecht" : m.vestigingsplaats;
                    return (
                      <tr key={m.email + m.voornaam} className="row-rise" style={{ "--i": ri } as React.CSSProperties}>
                        <td>{m.aanhef}</td>
                        <td>{m.voorletters}</td>
                        <td>{m.voornaam}</td>
                        <td>{m.tussenvoegsel || "—"}</td>
                        <td style={{ fontWeight: 600 }}>{m.achternaam}</td>
                        <td className="mono">{email}</td>
                        <td>{m.functie}</td>
                        <td>{m.titels || "—"}</td>
                        <td>{m.nob}</td>
                        <td>{plaats}</td>
                        <td>
                          {m.status === "correct" ? (
                            <Chip status="correct" />
                          ) : besluit ? (
                            <Chip
                              status={besluit.wijze === "mail" ? "opgevraagd" : "correct"}
                              label={besluit.wijze === "mail" ? "Opgevraagd" : "Gecorrigeerd"}
                              pop
                            />
                          ) : (
                            <Chip status="aandacht" label="Controleren" />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="note" style={{ marginTop: 12 }}>
              {overigeMedewerkers.length} van {overigeMedewerkersTotaal} medewerkers getoond — de overige{" "}
              {overigeMedewerkersTotaal - overigeMedewerkers.length} zijn zonder bijzonderheden uitgelezen.
            </p>
          </>
        )}

        {tab === "Contactpersonen" && (
          <div className="tbl-wrap rise">
            <table className="tbl">
              <thead>
                <tr><th>Rol</th><th>Naam</th><th>E-mailadres</th><th>Bron</th><th>Status</th></tr>
              </thead>
              <tbody>
                {contactpersonen.map((c, ri) => {
                  const opgevraagd = c.rol === "Compliance officer" && complianceOpgevraagd;
                  return (
                    <tr key={c.rol} className="row-rise" style={{ "--i": ri } as React.CSSProperties}>
                      <td style={{ fontWeight: 600 }}>{c.rol}</td>
                      <td>{c.naam}</td>
                      <td className="mono">{c.email}</td>
                      <td className="small">{c.bron}</td>
                      <td><Chip status={statusNa(c.status, opgevraagd)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
