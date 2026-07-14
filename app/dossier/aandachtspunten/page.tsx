"use client";

import Link from "next/link";
import { signalen } from "@/lib/data";
import { useDemo } from "@/lib/store";
import SignaalCard from "@/components/SignaalCard";

export default function Aandachtspunten() {
  const demo = useDemo();

  return (
    <div>
      <div className="page-head">
        <p className="sub" style={{ maxWidth: 640 }}>
          De assistent vergelijkt het inschrijfformulier met het personeelsbestand en signaleert
          wat ontbreekt of niet overeenkomt. Een signaal is geen oordeel: iedere beslissing blijft
          bij de behandelaar.
        </p>
        <button className="btn-ghost" onClick={demo.openDrawer}>
          Conceptmail openen
        </button>
      </div>

      <div className="stack-14 section-gap">
        {signalen.map((s, i) => (
          <SignaalCard key={s.id} signaal={s} index={i} />
        ))}
      </div>

      {demo.dossierGereed && (
        <div className="status-banner section-gap">
          <span>Alle signalen zijn afgehandeld — het dossier is gereed voor interne beoordeling.</span>
          <Link href="/dossier/gereed" className="btn btn-sm" style={{ marginLeft: "auto" }}>
            Dossier gereedmaken <span className="arrow">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
