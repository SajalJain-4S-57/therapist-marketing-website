"use client";
import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const items = [
  {
    title: "Education",
    content: "Doctor of Psychology (PsyD) in Clinical Psychology. Specialized training in adult psychotherapy, trauma-focused care, and evidence-based treatment modalities including CBT and EMDR."
  },
  {
    title: "Licensure",
    content: "Licensed Clinical Psychologist in the state of California. Maintains active licensure with ongoing continuing education and adherence to APA ethical guidelines."
  },
  {
    title: "Certifications & Modalities",
    content: "Trained in Eye Movement Desensitization and Reprocessing (EMDR), Mindfulness-Based Stress Reduction (MBSR), Cognitive-Behavioral Therapy (CBT), and body-oriented therapeutic techniques for trauma and anxiety."
  },
];

export default function BackgroundSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section style={{ backgroundColor: "#F4F1EE", padding: "80px 24px" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <FadeIn>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400, color: "#2C3E35", marginBottom: "3rem", fontFamily: "'DM Serif Display', serif" }}>
            Professional Background
          </h2>
        </FadeIn>

        <div style={{ borderTop: "1px solid rgba(44,62,53,0.25)" }} />

        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <FadeIn key={index} delay={index * 100}>
              <div style={{ borderBottom: "1px solid rgba(44,62,53,0.25)" }}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  <span style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)", color: "#2C3E35", fontFamily: "'DM Serif Display', serif" }}>{item.title}</span>
                  <span style={{ fontSize: "1.5rem", color: "#4A7C6F", lineHeight: 1, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.3s", display: "inline-block" }}>+</span>
                </button>
                <div style={{ overflow: "hidden", maxHeight: isOpen ? "200px" : "0", transition: "max-height 0.3s ease" }}>
                  <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(44,62,53,0.7)", paddingBottom: "20px", fontFamily: "'DM Sans', sans-serif" }}>{item.content}</p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
