"use client";
import Image from "next/image";
import FAQItem from "@/components/sections/FAQItem";
import FadeIn from "@/components/ui/FadeIn";
import { useEffect, useState } from "react";

export default function FAQSection() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{ backgroundColor: "#D6DDD8" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        minHeight: isMobile ? "auto" : "85vh",
      }}>
        {/* Image — fixed height, not affected by expanding content */}
        {!isMobile && (
          <div style={{ position: "sticky", top: "60px", height: "85vh", overflow: "hidden" }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              height: "100%", padding: "80px 60px",
            }}>
              <div style={{
                position: "relative", width: "360px", height: "520px",
                overflow: "hidden", borderRadius: "9999px 9999px 0 0",
              }}>
                <Image src="/office2.jpeg" alt="Santa Monica therapy office" fill className="object-cover" />
              </div>
            </div>
          </div>
        )}

        <FadeIn delay={100}>
          <div style={{ padding: isMobile ? "48px 24px" : "80px 80px 80px 40px" }}>
            <h2 style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 400,
              color: "#2C3E35", marginBottom: "2rem",
              fontFamily: "'DM Serif Display', serif",
            }}>
              FAQs
            </h2>
            <div style={{ borderTop: "1px solid rgba(44,62,53,0.25)" }} />
            <FAQItem
              question="Do you offer in-person and telehealth sessions?"
              answer="Yes. I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located anywhere in California. My office is a quiet, private space designed to feel calm and grounding, with natural light and a comfortable environment."
            />
            <FAQItem
              question="What approaches do you use in therapy?"
              answer="I integrate evidence-based methods including cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques. The approach is tailored to each client's needs and what they're working through."
            />
            <FAQItem
              question="Do you work with trauma?"
              answer="Yes, trauma work is an important part of my practice. I work with single-incident trauma as well as more complex, long-standing patterns from childhood, relationships, or chronic stress. My approach is paced carefully with a strong emphasis on safety and stabilization."
            />
            <FAQItem
              question="Who do you typically work with?"
              answer="I work with adults—often high-achieving, thoughtful individuals such as entrepreneurs, creatives, and professionals—who feel functional on the outside but are internally exhausted, stuck in overthinking, or emotionally on edge."
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
