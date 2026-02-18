import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

export default function Contact() {
  return (
    <section style={{ backgroundColor: "#F4F1EE", padding: "80px 24px" }}>
      <FadeIn>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "48px",
        }}>
          <div>
            <h3 style={{ fontSize: "1.6rem", fontWeight: 400, color: "#2C3E35", marginBottom: "1.5rem", fontFamily: "'DM Serif Display', serif" }}>Dr. Maya Reynolds, PsyD</h3>
            <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#2C3E35", marginBottom: "0.5rem", fontFamily: "'DM Sans', sans-serif" }}>Licensed Clinical Psychologist</p>
            <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#2C3E35", marginBottom: "1.25rem", fontFamily: "'DM Sans', sans-serif" }}>123th Street 45 W<br />Santa Monica, CA 90401</p>
            <a href="mailto:hello@drmayareynolds.com" style={{ display: "block", fontSize: "1rem", color: "#2C3E35", marginBottom: "0.6rem", textUnderlineOffset: "3px", fontFamily: "'DM Sans', sans-serif" }}>hello@drmayareynolds.com</a>
            <a href="tel:3105550000" style={{ display: "block", fontSize: "1rem", color: "#2C3E35", textUnderlineOffset: "3px", fontFamily: "'DM Sans', sans-serif" }}>(310) 555-0000</a>
          </div>

          <div>
            <h4 style={{ fontSize: "1.2rem", fontWeight: 400, color: "#2C3E35", marginBottom: "1.25rem", fontFamily: "'DM Serif Display', serif" }}>Office Hours</h4>
            <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#2C3E35", fontFamily: "'DM Sans', sans-serif" }}>Monday &ndash; Friday<br />9am &ndash; 6pm</p>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.75, color: "rgba(44,62,53,0.65)", marginTop: "0.75rem", fontFamily: "'DM Sans', sans-serif" }}>In-person · Santa Monica<br />Telehealth · All of California</p>
          </div>

          <div>
            <h4 style={{ fontSize: "1.2rem", fontWeight: 400, color: "#2C3E35", marginBottom: "1.25rem", fontFamily: "'DM Serif Display', serif" }}>Navigate</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <Link href="/" style={{ fontSize: "1rem", color: "#2C3E35", textUnderlineOffset: "3px", fontFamily: "'DM Sans', sans-serif" }}>Home</Link>
              <Link href="/contact" style={{ fontSize: "1rem", color: "#2C3E35", textUnderlineOffset: "3px", fontFamily: "'DM Sans', sans-serif" }}>Contact</Link>
              <Link href="/blog" style={{ fontSize: "1rem", color: "#2C3E35", textUnderlineOffset: "3px", fontFamily: "'DM Sans', sans-serif" }}>Blog</Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
