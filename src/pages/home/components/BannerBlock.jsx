import React from "react";
import { liveModels } from "../../../data/affiliateModels";

/* variant: "live" | "promo" | "affiliate" */
export default function BannerBlock({ variant = "live" }) {
  if (variant === "live") {
    return (
      <section
        style={{
          background: "linear-gradient(135deg, rgba(255,59,92,0.12) 0%, rgba(156,39,176,0.12) 100%)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "28px 24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div className="xh-live-dot" style={{ width: 10, height: 10 }} />
            <span
              style={{
                color: "#ff6b80",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              En vivo ahora
            </span>
          </div>

          <div
            style={{
              width: 1,
              height: 32,
              background: "rgba(255,255,255,0.08)",
              flexShrink: 0,
            }}
            className="hidden sm:block"
          />

          <div
            style={{
              display: "flex",
              gap: 8,
              overflowX: "auto",
              flexGrow: 1,
              scrollbarWidth: "none",
            }}
          >
            {liveModels.map((model) => (
              <a
                key={model.id}
                href={`/model/${model.slug}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "5px 12px",
                  borderRadius: 20,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  textDecoration: "none",
                  flexShrink: 0,
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(233,30,140,0.12)";
                  e.currentTarget.style.borderColor = "rgba(233,30,140,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#ff3b5c",
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
                  {model.name}
                </span>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
                  {model.viewers >= 1000
                    ? `${(model.viewers / 1000).toFixed(1)}k`
                    : model.viewers}
                </span>
              </a>
            ))}
          </div>

          <a
            href="#en-vivo"
            className="xh-btn-sm"
            style={{ flexShrink: 0 }}
          >
            Ver todas →
          </a>
        </div>
      </section>
    );
  }

  if (variant === "promo") {
    return (
      <section
        style={{
          padding: "72px 24px",
          background: "#08080f",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              borderRadius: 24,
              overflow: "hidden",
              position: "relative",
              padding: "56px 48px",
              background: "linear-gradient(135deg, rgba(233,30,140,0.14) 0%, rgba(156,39,176,0.14) 50%, rgba(63,39,176,0.14) 100%)",
              border: "1px solid rgba(233,30,140,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 32,
            }}
          >
            {/* Background decoration */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                right: -60,
                top: -60,
                width: 360,
                height: 360,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(156,39,176,0.15) 0%, transparent 65%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: -40,
                bottom: -40,
                width: 280,
                height: 280,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(233,30,140,0.1) 0%, transparent 65%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", zIndex: 1, maxWidth: 540 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(255,215,0,0.1)",
                  border: "1px solid rgba(255,215,0,0.25)",
                  borderRadius: 5,
                  padding: "4px 10px",
                  marginBottom: 16,
                }}
              >
                <span style={{ fontSize: 11 }}>⭐</span>
                <span style={{ color: "#ffe082", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em" }}>
                  ACCESO PREMIUM
                </span>
              </div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  fontWeight: 900,
                  margin: "0 0 12px",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                }}
              >
                Experiencias exclusivas
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  sin límites
                </span>
              </h3>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, margin: 0, lineHeight: 1.6 }}>
                Accede a shows privados, contenido exclusivo y transmisiones en tiempo real. Los mejores perfiles del momento.
              </p>
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <a href="#modelos" className="xh-btn-primary" style={{ fontSize: 16, padding: "16px 36px" }}>
                Explorar ahora
              </a>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: 0, textAlign: "center", width: "100%" }}>
                Nuevas apariciones cada semana
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "affiliate") {
    return (
      <section
        style={{
          padding: "0 24px 72px",
          background: "#08080f",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              borderRadius: 16,
              padding: "20px 28px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #e91e8c, #9c27b0)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                💎
              </div>
              <div>
                <p style={{ color: "#fff", fontWeight: 700, fontSize: 14, margin: 0 }}>Nuevas destacadas</p>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, margin: 0 }}>
                  Actualizaciones semanales · Contenido exclusivo
                </p>
              </div>
            </div>
            <a href="#modelos" className="xh-btn-ghost">
              Ver todas las modelos →
            </a>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
