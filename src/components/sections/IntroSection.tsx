"use client";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { useEffect, useState } from "react";

export default function IntroSection() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{ backgroundColor: "#EAE4DC" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        minHeight: isMobile ? "auto" : "80vh",
      }}>
        <FadeIn delay={0}>
          <div style={{
            display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: isMobile ? "48px 20px" : "96px 80px",
            borderRight: isMobile ? "none" : "1px solid rgba(44,62,53,0.15)",
            borderBottom: isMobile ? "1px solid rgba(44,62,53,0.15)" : "none",
            minHeight: isMobile ? "auto" : "80vh",
          }}>
            <div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400, lineHeight: 1.1, color: "#2C3E35", marginBottom: "1.75rem", fontFamily: "'DM Serif Display', serif" }}>
                You can feel like yourself again.
              </h2>
              <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", marginBottom: "1.25rem", fontFamily: "'DM Sans', sans-serif" }}>
                Many people I work with are capable and self-aware—yet quietly exhausted. They hold everything together on the outside while managing constant worry, tension, or a sense that something feels off.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", fontFamily: "'DM Sans', sans-serif" }}>
                Therapy is a space to slow down, understand what's underneath, and build a more grounded way of living—without having to have it all figured out first.
              </p>
            </div>
            <div style={{ marginTop: "3rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(44,62,53,0.2)" }}>
              <a href="/contact" className="btn-dark">Get in touch &rarr;</a>
            </div>
          </div>
        </FadeIn>
        <div style={{ position: "relative", minHeight: isMobile ? "260px" : "auto" }}>
          <Image src="/office1.jpeg" alt="Dr. Maya Reynolds therapy office" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
