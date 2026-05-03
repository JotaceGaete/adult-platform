import React from "react";
import { Link } from "react-router-dom";

export default function HomeFooter() {
  return (
    <footer
      style={{
        background: "#050508",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "48px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 32,
            marginBottom: 40,
            paddingBottom: 40,
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Brand */}
          <div>
            <span
              style={{
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: "-0.04em",
                background: "linear-gradient(135deg, #e91e8c 0%, #9c27b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "block",
                marginBottom: 8,
              }}
            >
              XSTREAM
            </span>
            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: 12,
                margin: 0,
                maxWidth: 240,
                lineHeight: 1.6,
              }}
            >
              Plataforma de entretenimiento adulto premium. Contenido exclusivo y transmisiones en vivo.
            </p>
          </div>

          {/* Links columns */}
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <p
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  margin: "0 0 12px",
                }}
              >
                Plataforma
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { href: "#modelos", label: "Modelos" },
                  { href: "#en-vivo", label: "En vivo" },
                  { href: "#galeria", label: "Galería" },
                  { href: "#editorial", label: "Ranking" },
                ].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: 13,
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "rgba(255,255,255,0.75)")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.4)")}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  margin: "0 0 12px",
                }}
              >
                Legal
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { href: "/privacy", label: "Privacidad" },
                  { href: "/terms", label: "Términos de uso" },
                  { href: "#contacto", label: "Contacto" },
                  { href: "/refunds", label: "Políticas" },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    to={href}
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: 13,
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "rgba(255,255,255,0.75)")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.4)")}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          {/* 18+ badge + disclaimer */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: "rgba(233,30,140,0.12)",
                border: "1px solid rgba(233,30,140,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  color: "#e91e8c",
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                }}
              >
                18+
              </span>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.28)",
                fontSize: 11,
                margin: 0,
                maxWidth: 480,
                lineHeight: 1.5,
              }}
            >
              Contenido para mayores de 18 años. Este sitio puede contener enlaces patrocinados.
              Al continuar navegando aceptas nuestros términos y condiciones.
            </p>
          </div>

          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, margin: 0, flexShrink: 0 }}>
            © {new Date().getFullYear()} XSTREAM · Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
