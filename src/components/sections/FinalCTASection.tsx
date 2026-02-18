import FadeIn from "@/components/ui/FadeIn";

export default function FinalCTASection() {
  return (
    <section style={{ backgroundColor: "#2C3E35", padding: "100px 24px" }}>
      <FadeIn>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 400, color: "#ffffff", lineHeight: 1.05, marginBottom: "1.75rem", fontFamily: "'DM Serif Display', serif" }}>
            Ready to take the first step?
          </h2>
          <p style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)", lineHeight: 1.75, color: "rgba(255,255,255,0.8)", marginBottom: "2.5rem", fontFamily: "'DM Sans', sans-serif" }}>
            Whether you&rsquo;re dealing with anxiety, recovering from burnout, or processing experiences that still feel heavy—I&rsquo;m here to help. Reach out to schedule a consultation and let&rsquo;s see if we&rsquo;re a good fit.
          </p>
          <a href="/contact" className="btn-light">Schedule a Consultation &rarr;</a>
        </div>
      </FadeIn>
    </section>
  );
}
