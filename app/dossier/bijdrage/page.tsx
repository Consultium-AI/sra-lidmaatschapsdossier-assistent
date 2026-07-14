"use client";

import { euro, professionals, staffel, thomas } from "@/lib/data";
import { useDemo } from "@/lib/store";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import Tick from "@/components/Tick";

export default function Instapbijdrage() {
  const demo = useDemo();
  const geteld = demo.thomasProfessional ? [...professionals, { ...thomas, classificatie: "Contributieplichtig" }] : professionals;
  const aantal = geteld.length;
  const actief = staffel.find((s) => aantal >= s.min && aantal <= s.max)!;

  return (
    <div>
      <Reveal as="h2" className="title">Indicatieve instapbijdrage</Reveal>
      <p className="sub" style={{ maxWidth: 640, marginTop: 8 }}>
        De bijdrage volgt de openbare SRA-staffel en telt de herkende contributieplichtige
        professionals. De telling is volledig controleerbaar.
      </p>

      <div className="section-gap split-2">
        <div className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
          <div className="label" style={{ marginBottom: 14 }}>Berekening</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
            <span className="stat-num" style={{ fontSize: "clamp(40px, 4.6vw, 62px)" }}>
              <CountUp value={actief.bedrag} format="euro" delay={350} duration={1100} />
            </span>
            <span className="small">indicatieve toetredingsbijdrage</span>
          </div>
          <div className="divider" />
          <div className="kv">
            <span className="k">Herkende professionals</span>
            <span className="v mono">{aantal}</span>
          </div>
          <div className="kv">
            <span className="k">Toegepaste staffel</span>
            <span className="v">{actief.grens}</span>
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            Automatisch berekend op basis van de herkende functies en titels. Definitieve controle
            door SRA vereist.
          </p>
          {demo.thomasProfessional && (
            <p className="note" style={{ marginTop: 8 }}>
              Thomas de Groot is toegevoegd als 7e professional — de aanvraag blijft binnen de
              staffel 4–20, de bijdrage verandert niet.
            </p>
          )}
        </div>

        <div className="card rise" style={{ "--i": 2, padding: "10px 8px" } as React.CSSProperties}>
          <div className="label" style={{ margin: "12px 16px 8px" }}>Openbare SRA-staffel</div>
          <div>
            {staffel.map((s) => (
              <div key={s.grens} className={`staffel-rij ${s === actief ? "is-actief" : ""}`}>
                <span>{s.grens}</span>
                <span className="mono">{euro(s.bedrag)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-gap tbl-wrap rise" style={{ "--i": 3 } as React.CSSProperties}>
        <table className="tbl">
          <thead>
            <tr><th></th><th>Meegetelde professional</th><th>Titel</th><th>Functie</th><th>Vestiging</th><th>Bron</th></tr>
          </thead>
          <tbody>
            {geteld.map((p, i) => (
              <tr key={p.naam} className="row-rise" style={{ "--i": i } as React.CSSProperties}>
                <td style={{ width: 34 }}><Tick size={14} delay={0.35 + i * 0.09} color="var(--ok)" /></td>
                <td style={{ fontWeight: 600 }}>{p.naam}</td>
                <td>{p.titel}</td>
                <td>{p.functie}</td>
                <td>{p.vestiging}</td>
                <td className="small">{p.bron}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!demo.signalen["classificatie"].afhandeling && (
        <p className="note section-gap">
          Let op: aandachtspunt 5 (classificatie Thomas de Groot) staat nog open en kan deze
          telling beïnvloeden.
        </p>
      )}
    </div>
  );
}
