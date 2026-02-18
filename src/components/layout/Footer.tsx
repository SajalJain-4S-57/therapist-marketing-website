import Link from "next/link";

export default function SubFooter() {
  return (
    <div style={{ backgroundColor: "#DDD5C8", padding: "36px 24px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", color: "#2C3E35", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "16px", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
          {[
            { href: "/privacy", label: "Privacy & Cookies Policy" },
            { href: "/estimate", label: "Good Faith Estimate" },
            { href: "/terms", label: "Website Terms & Conditions" },
            { href: "/disclaimer", label: "Disclaimer" },
          ].map((l) => (
            <Link key={l.href} href={l.href} style={{ color: "#2C3E35", textDecoration: "underline", textUnderlineOffset: "3px" }}>{l.label}</Link>
          ))}
        </div>
        <p>All Rights Reserved &copy; 2025 Dr. Maya Reynolds, PsyD. Santa Monica, CA.</p>
      </div>
    </div>
  );
}
