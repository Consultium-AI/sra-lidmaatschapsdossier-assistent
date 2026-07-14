// Iedere navigatie krijgt dezelfde zachte scène-entree: opstijgen en scherpstellen.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
