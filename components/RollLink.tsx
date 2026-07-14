import Link from "next/link";

// Letter-roll hover: ieder teken bestaat twee keer in een 1em-hoog venster.
export default function RollLink({ href, text }: { href: string; text: string }) {
  return (
    <Link href={href} className="roll-link" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span className="cw" key={i}>
          <span className="cs" style={{ "--i": i } as React.CSSProperties}>
            <span className="ch">{ch}</span>
            <span className="ch" aria-hidden="true">{ch}</span>
          </span>
        </span>
      ))}
    </Link>
  );
}
