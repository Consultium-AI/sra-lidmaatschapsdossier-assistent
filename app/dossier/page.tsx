"use client";

import Link from "next/link";
import { useDemo } from "@/lib/store";
import CountUp from "@/components/CountUp";
import Tick from "@/components/Tick";

function Punt({ ok, tekst, openTekst }: { ok: boolean; tekst: string; openTekst?: string }) {
  return (
    <div className="kv">
      <span className="k">{ok ? tekst : openTekst ?? tekst}</span>
      <span className="v" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: ok ? "var(--ok)" : "var(--warn)" }}>
        {ok ? <><Tick size={13} color="var(--ok)" /> compleet</> : "ontbreekt"}
      </span>
    </div>
  );
}

export default function Dossieroverzicht() {
  const demo = useDemo();
  const compliance = !!demo.signalen["compliance"].afhandeling;
  const datum = !!demo.signalen["datum"].afhandeling;
  const professionals = demo.thomasProfessional ? 7 : 6;

  return (
    <div>
      <div className="card-grid">
        <div className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
          <div className="label" style={{ marginBottom: 10 }}>Organisatie</div>
          <div className="kv"><span className="k">KvK</span><span className="v mono">30123456</span></div>
          <div className="kv"><span className="k">Hoofdvestiging</span><span className="v">Utrecht</span></div>
          <div className="kv"><span className="k">Nevenvestigingen</span><span className="v mono">1</span></div>
          <div className="kv"><span className="k">Wta-vergunning</span><span className="v">Nee</span></div>
        </div>

        <div className="card rise" style={{ "--i": 2 } as React.CSSProperties}>
          <div className="label" style={{ marginBottom: 10 }}>Omvang</div>
          <div className="kv"><span className="k">Medewerkers</span><span className="v mono"><CountUp value={24} delay={300} /></span></div>
          <div className="kv"><span className="k">FTE</span><span className="v mono"><CountUp value={18.6} format="fte" delay={380} /></span></div>
          <div className="kv"><span className="k">Contributieplichtige professionals</span><span className="v mono"><CountUp value={professionals} delay={460} /></span></div>
          <div className="kv"><span className="k">Omzet</span><span className="v mono"><CountUp value={2850000} format="euro" delay={540} /></span></div>
        </div>

        <div className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
          <div className="label" style={{ marginBottom: 10 }}>Contactpersonen</div>
          <Punt ok tekst="Lidmaatschap" />
          <Punt ok tekst="Review" />
          {compliance ? (
            <div className="kv">
              <span className="k">Compliance</span>
              <span className="v" style={{ color: "var(--info)" }}>opgevraagd</span>
            </div>
          ) : (
            <Punt ok={false} tekst="Compliance" />
          )}
          <Punt ok tekst="Geregistreerde gegevens" />
        </div>

        <div className="card rise" style={{ "--i": 4 } as React.CSSProperties}>
          <div className="label" style={{ marginBottom: 10 }}>Documentstatus</div>
          <Punt ok tekst="PDF ontvangen" />
          <Punt ok tekst="Excel ontvangen" />
          <Punt ok tekst="Handtekening aanwezig" />
          {datum ? (
            <div className="kv">
              <span className="k">Datum</span>
              <span className="v" style={{ color: "var(--info)" }}>opgevraagd</span>
            </div>
          ) : (
            <Punt ok={false} tekst="Datum" />
          )}
        </div>
      </div>

      <div
        className="card rise section-gap"
        style={{ "--i": 5, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap" } as React.CSSProperties}
      >
        <div>
          <div style={{ fontWeight: 650, fontSize: 16 }}>
            {demo.dossierGereed
              ? "Alle aandachtspunten zijn afgehandeld."
              : `De automatische controle vond ${demo.openSignalen} punt${demo.openSignalen === 1 ? "" : "en"} die om een beoordeling vragen.`}
          </div>
          <p className="small" style={{ marginTop: 4 }}>
            {demo.dossierGereed
              ? "Het dossier kan worden gereedgemaakt voor interne beoordeling."
              : "Ieder punt is een signaal — de beslissing blijft bij de behandelaar."}
          </p>
        </div>
        {demo.dossierGereed ? (
          <Link href="/dossier/gereed" className="btn">
            Dossier gereedmaken <span className="arrow">→</span>
          </Link>
        ) : (
          <Link href="/dossier/aandachtspunten" className="btn">
            Bekijk {demo.openSignalen} aandachtspunt{demo.openSignalen === 1 ? "" : "en"} <span className="arrow">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
