import Link from "next/link";

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={{ padding: "12px 0 4px", fontSize: "14px" }}>
      <ol style={{ display: "flex", flexWrap: "wrap", listStyle: "none", margin: 0, padding: 0, gap: "4px", alignItems: "center" }}>
        {items.map((item, i) => (
          <li key={item.name} style={{ display: "flex", alignItems: "center", gap: "4px", color: "#6c757d" }}>
            {i > 0 && <span aria-hidden="true" style={{ color: "#adb5bd" }}>&gt;</span>}
            {i < items.length - 1 ? (
              <Link href={item.href} style={{ color: "#0d6efd", textDecoration: "none" }}>{item.name}</Link>
            ) : (
              <span style={{ color: "#495057" }}>{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
