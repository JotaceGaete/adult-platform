import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        transition: "background 0.3s, backdrop-filter 0.3s, border-color 0.3s",
        background: scrolled ? "rgba(8,8,15,0.93)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.08)" : "transparent"}`,
      }}
    >
      <Link to="/" style={{ textDecoration: "none", flexShrink: 0 }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #e91e8c 0%, #9c27b0 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          XSTREAM
        </span>
      </Link>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 32,
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        className="hidden sm:flex"
      >
        {[
          { href: "#modelos", label: "Modelos" },
          { href: "#en-vivo", label: "En vivo" },
          { href: "#galeria", label: "Galería" },
          { href: "#editorial", label: "Destacadas" },
        ].map(({ href, label }) => (
          <a key={href} href={href} className="xh-nav-link">
            {label}
          </a>
        ))}
      </div>

      <a href="#modelos" className="xh-btn-sm">
        Explorar ahora
      </a>
    </nav>
  );
}
