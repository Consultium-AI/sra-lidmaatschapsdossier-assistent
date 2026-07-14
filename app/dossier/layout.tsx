"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/lib/store";
import Reveal from "@/components/Reveal";
import Chip from "@/components/Chip";
import ProgressSteps from "@/components/ProgressSteps";

const tabs = [
  { href: "/dossier", naam: "Overzicht" },
  { href: "/dossier/aandachtspunten", naam: "Aandachtspunten", badge: true },
  { href: "/dossier/gegevens", naam: "Gegevenscontrole" },
  { href: "/dossier/bijdrage", naam: "Instapbijdrage" },
  { href: "/dossier/gereed", naam: "Dossier gereedmaken" },
];

export default function DossierLayout({ children }: { children: React.ReactNode }) {
  const { openSignalen, dossierGereed } = useDemo();
  const pathname = usePathname();

  return (
    <div className="shell page">
      <div className="rise">
        <Link href="/" className="btn-text">← Alle aanvragen</Link>
      </div>

      <div className="page-head" style={{ marginTop: 18 }}>
        <div>
          <Reveal className="label">Lidmaatschapsaanvraag · ontvangen vandaag</Reveal>
          <Reveal as="h1" className="display" delay={0.07}>
            Van Dijk &amp; Partners Accountants B.V.
          </Reveal>
        </div>
        <div className="rise" style={{ "--d": "0.3s", display: "flex", alignItems: "center", gap: 12 } as React.CSSProperties}>
          {dossierGereed ? (
            <Chip status="correct" label="Gereed voor interne beoordeling" pop />
          ) : (
            <Chip status="aandacht" label={`Controle nodig — ${openSignalen} aandachtspunt${openSignalen === 1 ? "" : "en"}`} pop />
          )}
        </div>
      </div>

      <div style={{ margin: "20px 0 14px" }}>
        <ProgressSteps />
      </div>

      <nav className="tabs rise" style={{ "--i": 3 } as React.CSSProperties} aria-label="Dossieronderdelen">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`tab ${pathname === t.href ? "is-active" : ""}`}
          >
            {t.naam}
            {t.badge && (
              <span className={`badge ${openSignalen === 0 ? "badge-ok" : ""}`}>
                {openSignalen === 0 ? "✓" : openSignalen}
              </span>
            )}
          </Link>
        ))}
      </nav>

      <div style={{ paddingTop: 26 }}>{children}</div>
    </div>
  );
}
