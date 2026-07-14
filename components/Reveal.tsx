// Gemaskeerde tekst-reveal: één grammatica voor iedere titel-entree.
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "span",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}) {
  return (
    <Tag className={`mask ${className}`}>
      <span className="mask-in" style={{ "--d": `${delay}s` } as React.CSSProperties}>
        {children}
      </span>
    </Tag>
  );
}
