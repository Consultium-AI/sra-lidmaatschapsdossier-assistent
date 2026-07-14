import { Status } from "@/lib/data";

const config: Record<Status, { label: string; cls: string }> = {
  correct: { label: "Correct", cls: "chip-ok" },
  aandacht: { label: "Aandachtspunt", cls: "chip-warn" },
  ontbreekt: { label: "Ontbreekt", cls: "chip-err" },
  opgevraagd: { label: "Opgevraagd", cls: "chip-info" },
};

export default function Chip({
  status,
  label,
  pop = false,
}: {
  status: Status | "neutral";
  label?: string;
  pop?: boolean;
}) {
  const c = status === "neutral" ? { label: label ?? "", cls: "chip-neutral" } : config[status];
  return (
    <span className={`chip ${c.cls} ${pop ? "chip-pop" : ""}`}>
      <span className="dot" />
      {label ?? c.label}
    </span>
  );
}
