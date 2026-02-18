import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function Hero() {
  return (
    <section style={{ backgroundColor: "#F4F1EE" }}>
      <div className="hero-grid" style={{
        maxWidth: "1280px", margin: "0 auto", padding: "60px 24px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center", gap: "48px", minHeight: "88vh",
      }}>
        <FadeIn delay={0}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              position: "relative",
              width: "min(460px, 85vw)",
              height: "min(600px, 110vw)",
              overflow: "hidden", borderRadius: "9999px 9999px 0 0",
            }}>
              <Image src="/Dr__Maya_Reynolds.png" alt="Dr. Maya Reynolds, PsyD" fill priority className="object-cover" style={{ objectPosition: "center top" }} />
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={150}>
          <div style={{ textAlign: "left" }}>
            <p style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4A7C6F", marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif" }}>
              Licensed Clinical Psychologist · Santa Monica, CA
            </p>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 5rem)", fontWeight: 400, lineHeight: 1.05, color: "#2C3E35", marginBottom: "1.25rem", fontFamily: "'DM Serif Display', serif" }}>
              Anxiety & Trauma Therapy in Santa Monica, CA
            </h1>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "rgba(44,62,53,0.7)", marginBottom: "2rem", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
              Evidence-based therapy for high-achieving adults navigating anxiety, burnout, and the lasting effects of trauma.
            </p>
            <a href="/contact" className="btn-dark">Book a Consultation &rarr;</a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
