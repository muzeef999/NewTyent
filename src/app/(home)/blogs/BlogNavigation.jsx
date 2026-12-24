import Link from "next/link";

const blogOrder = [
  "how-does-a-water-ionizer-work",
  "hydrogen-rich-alkaline-water-benefits",
  "alkaline-ro-vs-ionized-water",
  "orp-drinking-water-india",
  "water-ionizer-vs-hydrogen-water-generator",
  "the-evolution-of-water-purification-from-boiling-water-to-water-ionizers",
  "tyent-uce-plus-series-luxury-water-ionizer-modern-homes",
  "ro-water-purifier-vs-water-ionizer",
  "best-alternative-to-kangen-water-machines-in-india",
  "common-alkaline-water-myths-indian-buyers-should-stop-believing",
];

export default function BlogNavigation({ currentSlug }) {
  const idx = blogOrder.indexOf(currentSlug);
  if (idx === -1) return null;

  const newer = idx > 0 ? blogOrder[idx - 1] : null;
  const older = idx < blogOrder.length - 1 ? blogOrder[idx + 1] : null;

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "40px", marginBottom: "20px", gap: "16px" }}>
      {older ? (
        <Link href={`/blogs/${older}`} style={{
          display: "inline-block",
          padding: "14px 36px",
          border: "1.5px solid #2a7d6e",
          borderRadius: "50px",
          color: "#2a7d6e",
          fontWeight: 600,
          fontSize: "15px",
          textDecoration: "none",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          background: "transparent",
        }}>
          Previous
        </Link>
      ) : <span />}
      {newer ? (
        <Link href={`/blogs/${newer}`} style={{
          display: "inline-block",
          padding: "14px 36px",
          borderRadius: "50px",
          color: "#fff",
          fontWeight: 600,
          fontSize: "15px",
          textDecoration: "none",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          background: "#2a7d6e",
          border: "1.5px solid #2a7d6e",
        }}>
          Next
        </Link>
      ) : <span />}
    </div>
  );
}
