// Getekend vinkje — hetzelfde motief in verwerking, voortgangsrail en statussen.
export default function Tick({
  size = 16,
  delay = 0.15,
  color = "currentColor",
}: {
  size?: number;
  delay?: number;
  color?: string;
}) {
  return (
    <svg
      className="tick"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8.5 L6.5 12 L13 4.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ "--d": `${delay}s` } as React.CSSProperties}
      />
    </svg>
  );
}
