"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Prix de référence en FCFA (maquette « Formules »).
const PERIODS = {
  week: { label: "Semaine", sub: "par semaine", plus: "1 500", premium: "2 500" },
  month: { label: "Mois", sub: "par mois", plus: "3 900", premium: "7 500" },
  six: { label: "6 mois", sub: "pour 6 mois", plus: "15 000", premium: "27 000" },
} as const;

type Period = keyof typeof PERIODS;

const Ctx = createContext<{ period: Period; setPeriod: (p: Period) => void }>({ period: "month", setPeriod: () => {} });

export function PeriodProvider({ children, initial = "month" }: { children: ReactNode; initial?: Period }) {
  const [period, setPeriod] = useState<Period>(initial);
  return <Ctx.Provider value={{ period, setPeriod }}>{children}</Ctx.Provider>;
}

export function PeriodToggle() {
  const { period, setPeriod } = useContext(Ctx);
  return (
    <>
      {(Object.keys(PERIODS) as Period[]).map((k) => (
        <button
          key={k}
          type="button"
          className={k === period ? "seg on" : "seg"}
          aria-pressed={k === period}
          onClick={() => setPeriod(k)}
        >
          {PERIODS[k].label}
        </button>
      ))}
    </>
  );
}

export function Price({ plan }: { plan: "plus" | "premium" }) {
  return <>{PERIODS[useContext(Ctx).period][plan]}</>;
}

export function PeriodLabel() {
  return <>{PERIODS[useContext(Ctx).period].sub}</>;
}
