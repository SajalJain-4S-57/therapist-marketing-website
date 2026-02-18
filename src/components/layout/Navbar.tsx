"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setVisible(currentY < lastY || currentY < 60);
      setLastY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: "#F4F1EE",
        borderBottom: "1px solid rgba(44,62,53,0.15)",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.3s ease",
      }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px",
        }}>
          <Link href="/" style={{
            fontSize: "18px", fontWeight: 500, color: "#2C3E35",
            textDecoration: "none", letterSpacing: "0.02em",
            fontFamily: "'DM Serif Display', serif",
            whiteSpace: "nowrap",
          }}>
            Dr. Maya Reynolds, PsyD
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: "28px" }} className="desktop-nav">
            <Link href="/blog" style={{ fontSize: "16px", color: "#2C3E35", textDecoration: "none", fontFamily: "'DM Sans', sans-serif" }}>Blog</Link>
            <Link href="/contact" style={{ fontSize: "16px", color: "#2C3E35", textDecoration: "none", fontFamily: "'DM Sans', sans-serif" }}>Contact</Link>
          </nav>

          {/* Hamburger button — mobile only */}
          <button
            onClick={() => setMenuOpen(true)}
            className="hamburger-btn"
            style={{
              background: "none", border: "none", cursor: "pointer",
              display: "none", flexDirection: "column", gap: "5px", padding: "4px",
            }}
            aria-label="Open menu"
          >
            <span style={{ display: "block", width: "22px", height: "1.5px", backgroundColor: "#2C3E35" }} />
            <span style={{ display: "block", width: "22px", height: "1.5px", backgroundColor: "#2C3E35" }} />
            <span style={{ display: "block", width: "22px", height: "1.5px", backgroundColor: "#2C3E35" }} />
          </button>
        </div>
      </header>

      {/* Full screen overlay menu */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 100,
        backgroundColor: "#F4F1EE",
        display: "flex", flexDirection: "column",
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? "all" : "none",
        transition: "opacity 0.3s ease",
      }}>
        {/* Top bar inside overlay */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 24px", height: "60px",
          borderBottom: "1px solid rgba(44,62,53,0.15)",
        }}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", fontSize: "20px", color: "#2C3E35" }}
            aria-label="Close menu"
          >
            ✕
          </button>
          <span style={{ fontSize: "18px", fontWeight: 500, color: "#2C3E35", fontFamily: "'DM Serif Display', serif" }}>
            Dr. Maya Reynolds, PsyD
          </span>
        </div>

        {/* Centered links */}
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "32px",
        }}>
          <Link href="/blog" onClick={() => setMenuOpen(false)} style={{
            fontSize: "2rem", color: "#2C3E35", textDecoration: "none",
            fontFamily: "'DM Serif Display', serif",
          }}>Blog</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} style={{
            fontSize: "2rem", color: "#2C3E35", textDecoration: "none",
            fontFamily: "'DM Serif Display', serif",
          }}>Contact</Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
