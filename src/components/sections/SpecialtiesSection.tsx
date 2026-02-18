import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

const specialties = [
  {
    title: "Anxiety & Panic",
    description: "Constant worry, tension in your body, difficulty sleeping, always bracing for something to go wrong—these are signs your nervous system needs support. Using CBT and mindfulness-based approaches, we'll work to quiet the noise and help you feel more at ease.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop&crop=center",
    alt: "Calm anxiety therapy"
  },
  {
    title: "Trauma & EMDR",
    description: "Whether you've experienced a single event or long-standing patterns from childhood or relationships, trauma work is central to my practice. I use EMDR and body-oriented techniques, paced carefully with an emphasis on safety and stabilization.",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop&crop=center",
    alt: "Trauma therapy and healing"
  },
  {
    title: "Burnout & Perfectionism",
    description: "Entrepreneurs, creatives, and professionals who feel disconnected after years of pushing throughout the life. Therapy becomes a space to slow down, reconnect with yourself, and develop more sustainable ways of living and working.",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=400&fit=crop&crop=center",
    alt: "Burnout recovery therapy"
  },
];

export default function SpecialtiesSection() {
  return (
    <section style={{ backgroundColor: "#F4F1EE", padding: "80px 24px" }}>
      <FadeIn>
        <h2 style={{
          textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 3rem)",
          fontWeight: 400, color: "#2C3E35", marginBottom: "12px",
          fontFamily: "'DM Serif Display', serif",
        }}>
          Areas of Specialty
        </h2>
        <p style={{
          textAlign: "center", fontSize: "1rem",
          color: "rgba(44,62,53,0.65)", marginBottom: "48px",
          fontFamily: "'DM Sans', sans-serif",
        }}>
          Evidence-based care for anxiety, trauma, and burnout in Santa Monica, CA
        </p>
      </FadeIn>

      <div className="specialties-grid" style={{
        maxWidth: "1280px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}>
        {specialties.map((s, i) => (
          <FadeIn key={s.title} delay={i * 120}>
            <div style={{
              backgroundColor: "#D6DDD8",
              border: "1px solid rgba(44,62,53,0.15)",
              padding: "36px 32px",
              display: "flex",
              flexDirection: "column",
            }}>
              <h3 style={{
                fontSize: "1.3rem", fontWeight: 400, color: "#2C3E35",
                marginBottom: "1rem", fontFamily: "'DM Serif Display', serif",
              }}>{s.title}</h3>
              <p style={{
                fontSize: "1rem", lineHeight: 1.75,
                color: "rgba(44,62,53,0.75)", fontFamily: "'DM Sans', sans-serif",
                marginBottom: "2rem", flex: 1,
              }}>{s.description}</p>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{
                  position: "relative", width: "180px", height: "180px",
                  borderRadius: "9999px", overflow: "hidden", flexShrink: 0,
                }}>
                  <Image src={s.image} alt={s.alt} fill className="object-cover" unoptimized />
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .specialties-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .specialties-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
