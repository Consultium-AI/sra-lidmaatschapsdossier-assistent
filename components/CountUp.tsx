"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({
  value,
  format = "int",
  duration = 950,
  delay = 0,
}: {
  value: number;
  format?: "int" | "euro" | "fte";
  duration?: number;
  delay?: number;
}) {
  const [n, setN] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const t0 = performance.now() + delay;
    const loop = (t: number) => {
      const p = Math.min(Math.max((t - t0) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration, delay]);

  const fmt = new Intl.NumberFormat("nl-NL", {
    minimumFractionDigits: format === "fte" ? 1 : 0,
    maximumFractionDigits: format === "fte" ? 1 : 0,
  });
  const text =
    format === "euro" ? `€ ${fmt.format(Math.round(n))}` : fmt.format(format === "fte" ? n : Math.round(n));

  return <span>{text}</span>;
}
