"use client";
import { useState } from "react";

export default function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid rgba(44,62,53,0.25)" }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: "16px",
          padding: "28px 0", background: "none", border: "none",
          cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{
          fontSize: "1.4rem", color: "#4A7C6F", lineHeight: 1, flexShrink: 0,
          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease",
          display: "inline-block", width: "24px",
        }}>+</span>
        <h3 style={{
          fontSize: "clamp(1.1rem, 2vw, 1.4rem)", color: "#2C3E35",
          fontWeight: 400, margin: 0, fontFamily: "'DM Serif Display', serif",
        }}>
          {question}
        </h3>
      </button>

      <div style={{
        display: "grid",
        gridTemplateRows: isOpen ? "1fr" : "0fr",
        transition: "grid-template-rows 0.35s ease",
      }}>
        <div style={{ overflow: "hidden" }}>
          <p style={{
            paddingLeft: "40px", paddingBottom: "28px",
            fontSize: "1rem", lineHeight: 1.75,
            color: "rgba(44,62,53,0.7)", margin: 0,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
