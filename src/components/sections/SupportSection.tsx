"use client";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { useEffect, useState } from "react";

export default function SupportSection() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{ backgroundColor: "#C9D4CF" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        minHeight: isMobile ? "auto" : "85vh",
      }}>
        <div style={{ position: "relative", minHeight: isMobile ? "260px" : "auto", order: isMobile ? 2 : 1 }}>
          <Image src="/office2.jpeg" alt="Calm therapy office" fill className="object-cover" />
        </div>
        <FadeIn delay={100}>
          <div style={{
            order: isMobile ? 1 : 2,
            display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: isMobile ? "48px 20px" : "96px 80px",
            minHeight: isMobile ? "auto" : "85vh",
          }}>
            <div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400, lineHeight: 1.1, color: "#2C3E35", marginBottom: "1.75rem", fontFamily: "'DM Serif Display', serif" }}>
                Functional on the outside. Struggling on the inside.
              </h2>
              <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", marginBottom: "1.25rem", fontFamily: "'DM Sans', sans-serif" }}>
                You may recognize yourself in some of these:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem 0" }}>
                {[
                  "Constant worry or a mind that won't slow down",
                  "Tension in your body, difficulty sleeping or relaxing",
                  "Feeling exhausted no matter how much you rest",
                  "Overthinking decisions or always bracing for the worst",
                  "Disconnected from yourself after years of pushing through",
                  "Past experiences that still affect your relationships or confidence",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "0.85rem", fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", fontFamily: "'DM Sans', sans-serif" }}>
                    <span style={{ marginTop: "10px", width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "#4A7C6F", flexShrink: 0, display: "inline-block" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.75)", fontFamily: "'DM Sans', sans-serif" }}>
                There is a way through. With the right support, things can genuinely feel different.
              </p>
            </div>
            <div style={{ marginTop: "3rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(44,62,53,0.2)" }}>
              <a href="/contact" className="btn-dark">Work with me &rarr;</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
