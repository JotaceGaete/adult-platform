import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels, liveModels } from "../../../data/affiliateModels";

const FALLBACK_CLASS = ["xh-fallback-0","xh-fallback-1","xh-fallback-2","xh-fallback-3",
  "xh-fallback-4","xh-fallback-5","xh-fallback-6","xh-fallback-7"];

const fallbackClass = (name) => FALLBACK_CLASS[name.charCodeAt(0) % FALLBACK_CLASS.length];

function MicroAvatar({ model, zIndex }) {
  const [err, setErr] = useState(false);
  return (
    <div style={{
      width: 38, height: 38, borderRadius: "50%",
      overflow: "hidden", flexShrink: 0,
      border: "2px solid rgba(8,8,15,0.9)",
      position: "relative", zIndex,
    }}>
      {!err
        ? <img src={model.image} alt={model.name} onError={() => setErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        : <div className={fallbackClass(model.name)} style={{ width: "100%", height: "100%" }} />
      }
    </div>
  );
}

export default function HeroSection() {
  const [bgErr, setBgErr] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  // Most-viewed live model as featured backdrop
  const featured = [...affiliateModels].sort((a, b) => b.viewers - a.viewers)[0];
  const liveStrip = liveModels.slice(0, 5);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      overflow: "hidden",
      background: "#08080f",
      display: "flex",
      alignItems: "center",
      paddingTop: 64,
    }}>
      {/* ── Full-bleed background ───────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {!bgErr
          ? <img
              src={featured.heroImage || featured.image}
              alt=""
              aria-hidden="true"
              onError={() => setBgErr(true)}
              style={{
                width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "center 20%",
              }}
            />
          : <div className={fallbackClass(featured.name)}
              style={{ width: "100%", height: "100%" }} />
        }

        {/* Left-heavy gradient so text stays readable */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(100deg, rgba(8,8,15,.97) 0%, rgba(8,8,15,.88) 28%, rgba(8,8,15,.55) 52%, rgba(8,8,15,.1) 75%, transparent 100%)",
        }} />
        {/* Bottom fade into next section */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 200,
          background: "linear-gradient(to top, #08080f 0%, transparent 100%)",
        }} />
        {/* Top vignette */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 140,
          background: "linear-gradient(to bottom, rgba(8,8,15,.65) 0%, transparent 100%)",
        }} />
      </div>

      {/* ── Content ────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: 1400,
        margin: "0 auto",
        padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 64px)",
      }}>
        <div style={{
          maxWidth: 660,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(22px)",
          transition: "opacity .65s ease, transform .65s ease",
        }}>
          {/* Live badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(255,59,92,.12)",
            border: "1px solid rgba(255,59,92,.35)",
            borderRadius: 6, padding: "6px 14px", marginBottom: 28,
          }}>
            <div className="xh-live-dot" />
            <span style={{ color: "#ff6b80", fontSize: 12, fontWeight: 700, letterSpacing: ".1em" }}>
              {liveModels.length} MODELOS EN VIVO AHORA
            </span>
          </div>

          {/* ── HEADLINE ──────────────────────────────────── */}
          <h1 style={{
            fontSize: "clamp(3.4rem, 8.5vw, 6.8rem)",
            fontWeight: 900,
            lineHeight: .94,
            letterSpacing: "-.04em",
            color: "#fff",
            margin: "0 0 26px",
          }}>
            Descubre<br />
            <span style={{
              background: "linear-gradient(130deg, #e91e8c 0%, #ce93d8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              experiencias
            </span><br />
            en vivo
          </h1>

          <p style={{
            color: "rgba(255,255,255,.52)",
            fontSize: "clamp(15px, 2.2vw, 18px)",
            lineHeight: 1.65,
            maxWidth: 440,
            margin: "0 0 40px",
          }}>
            Las mejores modelos transmitiendo en tiempo real. Shows privados y contenido exclusivo disponibles ahora.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a href="#modelos" className="xh-btn-primary"
              style={{ fontSize: 16, padding: "16px 34px" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Explorar ahora
            </a>
            <a href="#en-vivo" className="xh-btn-outline"
              style={{ fontSize: 16, padding: "16px 34px" }}>
              Ver en vivo
            </a>
          </div>

          {/* Live model strip */}
          <div style={{
            marginTop: 56,
            display: "flex", alignItems: "center", gap: 14,
            paddingTop: 32,
            borderTop: "1px solid rgba(255,255,255,.07)",
          }}>
            <div style={{ display: "flex" }}>
              {liveStrip.map((m, i) => (
                <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -10 }}>
                  <MicroAvatar model={m} zIndex={liveStrip.length - i} />
                </div>
              ))}
            </div>
            <div>
              <p style={{ color: "#fff", fontSize: 13, fontWeight: 700, margin: 0 }}>
                {liveStrip.slice(0, 3).map(m => m.name.split(" ")[0]).join(", ")} y más
              </p>
              <p style={{ color: "rgba(255,255,255,.38)", fontSize: 12, margin: 0, marginTop: 2 }}>
                Transmitiendo en este momento
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Featured name badge — bottom-right ─────────────── */}
      <div style={{
        position: "absolute",
        bottom: "clamp(32px, 5vw, 52px)",
        right: "clamp(24px, 5vw, 52px)",
        zIndex: 1, textAlign: "right",
        opacity: mounted ? 1 : 0,
        transition: "opacity .8s ease .2s",
      }}>
        <p style={{
          color: "rgba(255,255,255,.3)", fontSize: 10, fontWeight: 700,
          letterSpacing: ".12em", margin: "0 0 5px", textTransform: "uppercase",
        }}>
          Destacada
        </p>
        <p style={{ color: "#fff", fontSize: 22, fontWeight: 900, margin: "0 0 10px", letterSpacing: "-.02em" }}>
          {featured.name}
        </p>
        <button className="xh-btn-sm" onClick={() => navigate(`/model/${featured.slug}`)}>
          Ver perfil →
        </button>
      </div>

      {/* ── Scroll hint ─────────────────────────────────────── */}
      <div style={{
        position: "absolute", bottom: 28, left: "50%",
        transform: "translateX(-50%)", zIndex: 1,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        opacity: mounted ? .45 : 0, transition: "opacity 1s ease .5s",
      }}>
        <span style={{ color: "rgba(255,255,255,.5)", fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <svg width="16" height="20" viewBox="0 0 16 24" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.5">
          <rect x="1" y="1" width="14" height="20" rx="7" />
          <line x1="8" y1="6" x2="8" y2="10" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
