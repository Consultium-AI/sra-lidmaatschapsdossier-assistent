"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { aanvragen, overzichtStats } from "@/lib/data";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Chip from "@/components/Chip";
import { Status } from "@/lib/data";

const statusMap: Record<string, { status: Status | "neutral"; label?: string }> = {
  "Controle nodig": { status: "aandacht", label: "Controle nodig" },
  "Compleet": { status: "correct", label: "Compleet" },
  "Informatie ontbreekt": { status: "ontbreekt", label: "Informatie ontbreekt" },
  "In afwachting van aanvrager": { status: "opgevraagd", label: "In afwachting van aanvrager" },
};

export default function Aanvragenoverzicht() {
  const router = useRouter();

  return (
    <div className="shell page">
      <div className="page-head">
        <div>
          <Reveal className="label">Team Vereniging &amp; Relatiemanagement</Reveal>
          <Reveal as="h1" className="display" delay={0.07}>
            Lidmaatschapsaanvragen
          </Reveal>
        </div>
        <div className="rise" style={{ "--d": "0.35s" } as React.CSSProperties}>
          <Link href="/nieuw" className="btn">
            Nieuwe aanvraag verwerken <span className="arrow">→</span>
          </Link>
        </div>
      </div>

      <div className="line-draw" style={{ marginBottom: 26 }} />

      <div className="card-grid">
        {overzichtStats.map((s, i) => (
          <div key={s.label} className="card rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <div className="label" style={{ marginBottom: 12 }}>{s.label}</div>
            <div className="stat-num">
              <CountUp value={s.waarde} delay={350 + i * 90} />
            </div>
          </div>
        ))}
      </div>

      <div className="section-gap tbl-wrap rise" style={{ "--i": 5 } as React.CSSProperties}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Kantoor</th>
              <th>Ontvangen</th>
              <th className="num">Vestigingen</th>
              <th className="num">Medewerkers</th>
              <th>Status</th>
              <th aria-hidden="true"></th>
            </tr>
          </thead>
          <tbody>
            {aanvragen.map((a, i) => {
              const s = statusMap[a.status];
              return (
                <tr
                  key={a.id}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`row-rise ${a.interactief ? "row-link" : "row-dim"}`}
                  onClick={a.interactief ? () => router.push("/dossier") : undefined}
                  tabIndex={a.interactief ? 0 : undefined}
                  onKeyDown={a.interactief ? (e) => e.key === "Enter" && router.push("/dossier") : undefined}
                  aria-label={a.interactief ? `Open dossier ${a.kantoor}` : undefined}
                >
                  <td style={{ fontWeight: 600 }}>{a.kantoor}</td>
                  <td>{a.ontvangen}</td>
                  <td className="num mono">{a.vestigingen}</td>
                  <td className="num mono">{a.medewerkers}</td>
                  <td><Chip status={s.status} label={s.label} /></td>
                  <td className="num">
                    {a.interactief ? (
                      <span style={{ fontWeight: 600 }}>Openen <span className="open-cue">→</span></span>
                    ) : (
                      <span className="small">Ter illustratie</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="note section-gap rise" style={{ "--i": 6 } as React.CSSProperties}>
        In deze conceptdemo is alleen de aanvraag van Van Dijk &amp; Partners interactief uitgewerkt.
      </p>
    </div>
  );
}
