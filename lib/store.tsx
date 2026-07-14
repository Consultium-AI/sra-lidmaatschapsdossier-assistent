"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SignaalId, signalen } from "./data";

export type Afhandeling =
  | { wijze: "mail"; label: string }
  | { wijze: "besluit"; label: string };

export type SignaalState = {
  inMail: boolean;
  afhandeling: Afhandeling | null;
};

type DemoState = {
  signalen: Record<SignaalId, SignaalState>;
  mailVerzonden: boolean;
  thomasProfessional: boolean;
  drawerOpen: boolean;
};

const beginState = (): DemoState => ({
  signalen: {
    "compliance": { inMail: true, afhandeling: null },
    "datum": { inMail: true, afhandeling: null },
    "dubbel-email": { inMail: true, afhandeling: null },
    "vestiging": { inMail: true, afhandeling: null },
    "classificatie": { inMail: true, afhandeling: null },
  },
  mailVerzonden: false,
  thomasProfessional: false,
  drawerOpen: false,
});

type Store = DemoState & {
  openSignalen: number;
  dossierGereed: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  besluit: (id: SignaalId, label: string, opts?: { thomasProfessional?: boolean }) => void;
  herstel: (id: SignaalId) => void;
  markeerVerzonden: () => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);
const OPSLAG = "sra-demo-state-v1";

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(beginState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(OPSLAG);
      if (raw) setState({ ...beginState(), ...JSON.parse(raw), drawerOpen: false });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(OPSLAG, JSON.stringify({ ...state, drawerOpen: false }));
    } catch {}
  }, [state]);

  const besluit = useCallback((id: SignaalId, label: string, opts?: { thomasProfessional?: boolean }) => {
    setState((s) => ({
      ...s,
      thomasProfessional: opts?.thomasProfessional ?? s.thomasProfessional,
      signalen: {
        ...s.signalen,
        [id]: { inMail: false, afhandeling: { wijze: "besluit", label } },
      },
    }));
  }, []);

  const herstel = useCallback((id: SignaalId) => {
    setState((s) => ({
      ...s,
      thomasProfessional: id === "classificatie" ? false : s.thomasProfessional,
      signalen: { ...s.signalen, [id]: { inMail: true, afhandeling: null } },
    }));
  }, []);

  const markeerVerzonden = useCallback(() => {
    setState((s) => {
      const next = { ...s.signalen };
      for (const sig of signalen) {
        const cur = next[sig.id];
        if (!cur.afhandeling && cur.inMail) {
          next[sig.id] = { inMail: true, afhandeling: { wijze: "mail", label: "Opgevraagd bij aanvrager" } };
        }
      }
      return { ...s, signalen: next, mailVerzonden: true, drawerOpen: false };
    });
  }, []);

  const reset = useCallback(() => {
    setState(beginState());
    try { localStorage.removeItem(OPSLAG); } catch {}
  }, []);

  const openDrawer = useCallback(() => setState((s) => ({ ...s, drawerOpen: true })), []);
  const closeDrawer = useCallback(() => setState((s) => ({ ...s, drawerOpen: false })), []);

  const value = useMemo<Store>(() => {
    const openSignalen = signalen.filter((sig) => !state.signalen[sig.id].afhandeling).length;
    return {
      ...state,
      openSignalen,
      dossierGereed: openSignalen === 0,
      openDrawer,
      closeDrawer,
      besluit,
      herstel,
      markeerVerzonden,
      reset,
    };
  }, [state, openDrawer, closeDrawer, besluit, herstel, markeerVerzonden, reset]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDemo buiten DemoProvider gebruikt");
  return ctx;
}

// Regels voor de conceptmail: signalen die in de mail zitten en niet al via een eigen besluit zijn afgehandeld.
export function mailRegels(state: Record<SignaalId, SignaalState>) {
  return signalen.filter((s) => {
    const cur = state[s.id];
    return cur.inMail && (!cur.afhandeling || cur.afhandeling.wijze === "mail");
  });
}
