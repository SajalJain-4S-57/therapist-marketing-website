import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function AboutSection() {
  return (
    <section style={{ backgroundColor: "#F4F1EE", padding: "80px 24px" }}>
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        alignItems: "center", gap: "64px",
      }}>
        <FadeIn delay={0}>
          <div style={{ maxWidth: "480px" }}>
            <p style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4A7C6F", marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif" }}>
              About Dr. Maya Reynolds
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400, lineHeight: 1.1, color: "#2C3E35", marginBottom: "1.75rem", fontFamily: "'DM Serif Display', serif" }}>
              Hi, I&rsquo;m Dr. Maya Reynolds.
            </h2>
            <p style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", marginBottom: "1.25rem", fontFamily: "'DM Sans', sans-serif" }}>
              I&rsquo;m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences.
            </p>
            <p style={{ fontSize: "clamp(1rem, 1.8vw, 1.1rem)", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", marginBottom: "2rem", fontFamily: "'DM Sans', sans-serif" }}>
              I take a warm, collaborative, and grounded approach. I integrate CBT, EMDR, mindfulness-based practices, and body-oriented techniques to help clients understand both the emotional and physiological sides of what they&rsquo;re experiencing.
            </p>
            <a href="/contact" className="btn-sage">Let&rsquo;s connect &rarr;</a>
          </div>
        </FadeIn>
        <FadeIn delay={150}>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{
              position: "relative", width: "min(420px, 85vw)", height: "min(560px, 110vw)",
              overflow: "hidden", borderRadius: "9999px 9999px 0 0",
            }}>
              <Image src="/Dr__Maya_Reynolds.png" alt="Dr. Maya Reynolds, PsyD" fill className="object-cover" style={{ objectPosition: "center top" }} />
            </div>
            <div style={{
              position: "absolute", bottom: "-32px", right: "0",
              width: "clamp(100px, 18vw, 150px)", height: "clamp(100px, 18vw, 150px)",
              borderRadius: "9999px", overflow: "hidden", border: "4px solid #F4F1EE",
            }}>
              <Image src="/office1.jpeg" alt="Santa Monica therapy office" fill className="object-cover" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
