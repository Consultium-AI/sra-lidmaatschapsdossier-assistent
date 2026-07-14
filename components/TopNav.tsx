"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDemo } from "@/lib/store";
import RollLink from "./RollLink";

export default function TopNav() {
  const { reset } = useDemo();
  const router = useRouter();

  return (
    <header className="topnav">
      <div className="shell topnav-inner">
        <Link href="/" className="wordmark">
          <span className="wordmark-sra">SRA</span>
          <span className="wordmark-app">Lidmaatschapsdossier Assistent</span>
        </Link>
        <nav className="topnav-right" aria-label="Hoofdnavigatie">
          <RollLink href="/" text="Aanvragen" />
          <span className="demo-tag">Conceptdemo · fictieve gegevens</span>
          <button
            className="btn-text"
            onClick={() => {
              reset();
              router.push("/");
            }}
          >
            Demo herstarten
          </button>
        </nav>
      </div>
    </header>
  );
}
