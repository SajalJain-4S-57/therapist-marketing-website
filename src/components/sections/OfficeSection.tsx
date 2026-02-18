"use client";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function OfficeSection() {
  return (
    <section style={{ backgroundColor: "#EAE4DC", padding: "80px 24px" }}>
      <FadeIn>
        <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center", marginBottom: "48px" }}>
          <p style={{
            fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase",
            color: "#4A7C6F", marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif",
          }}>
            Santa Monica, CA
          </p>
          <h2 style={{
            fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400, lineHeight: 1.1,
            color: "#2C3E35", marginBottom: "1.5rem", fontFamily: "'DM Serif Display', serif",
          }}>
            A calm space designed for your healing
          </h2>
          <p style={{
            fontSize: "clamp(1rem, 1.8vw, 1.1rem)", lineHeight: 1.8,
            color: "rgba(44,62,53,0.75)", marginBottom: "2rem", fontFamily: "'DM Sans', sans-serif",
          }}>
            My Santa Monica office is a quiet, private space designed to feel grounding from the moment you arrive.
            Natural light, comfortable seating, and an uncluttered environment — clients often share that the space
            itself helps them feel more at ease before the session even begins.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            {["In-Person · Santa Monica", "Telehealth · All of California", "123th Street 45 W, CA 90401"].map((tag) => (
              <span key={tag} style={{
                display: "inline-block", border: "1px solid rgba(44,62,53,0.3)",
                padding: "7px 18px", fontSize: "0.75rem", letterSpacing: "0.12em",
                textTransform: "uppercase", color: "#2C3E35", fontFamily: "'DM Sans', sans-serif",
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={150}>
        <div style={{
          maxWidth: "900px", margin: "0 auto",
          position: "relative", height: "480px",
          borderRadius: "12px", overflow: "hidden",
        }}>
          <Image
            src="/office2.jpeg"
            alt="Dr. Maya Reynolds therapy office in Santa Monica"
            fill className="object-cover"
          />
        </div>
      </FadeIn>
    </section>
  );
}
