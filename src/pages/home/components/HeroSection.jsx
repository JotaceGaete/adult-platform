import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { liveModels, affiliateModels } from "../../../data/affiliateModels";

function ModelAvatar({ model }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        aspectRatio: "3/4",
        background: `linear-gradient(160deg, rgba(233,30,140,0.25) 0%, rgba(156,39,176,0.15) 100%)`,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        cursor: "pointer",
      }}
    >
      {!imgError ? (
        <img
          src={model.image}
          alt={model.name}
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, rgba(233,30,140,0.3) 0%, rgba(156,39,176,0.2) 100%)",
          }}
        >
          <span style={{ fontSize: 36, opacity: 0.4 }}>✦</span>
        </div>
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 10,
          right: 10,
        }}
      >
        {model.isLive && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              background: "rgba(255,59,92,0.9)",
              borderRadius: 4,
              padding: "2px 7px",
              marginBottom: 4,
            }}
          >
            <div className="xh-live-dot" style={{ width: 6, height: 6 }} />
            <span style={{ fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: "0.05em" }}>EN VIVO</span>
          </div>
        )}
        <p style={{ color: "#fff", fontSize: 12, fontWeight: 700, margin: 0, lineHeight: 1.2 }}>
          {model.name}
        </p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const featured = liveModels.slice(0, 1)[0] || affiliateModels[0];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#08080f",
        paddingTop: 64,
      }}
    >
      {/* Background gradient orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          className="xh-glow-orb"
          style={{
            position: "absolute",
            top: "15%",
            left: "-10%",
            width: "55vw",
            height: "55vw",
            maxWidth: 700,
            maxHeight: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(233,30,140,0.18) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="xh-glow-orb"
          style={{
            position: "absolute",
            top: "40%",
            right: "-5%",
            width: "40vw",
            height: "40vw",
            maxWidth: 500,
            maxHeight: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(156,39,176,0.16) 0%, transparent 65%)",
            filter: "blur(40px)",
            animationDelay: "3s",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "30%",
            width: "30vw",
            height: "30vw",
            maxWidth: 400,
            maxHeight: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(233,30,140,0.08) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "64px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}
        className="lg:flex-row lg:items-center lg:gap-16"
      >
        {/* Left: text + CTAs */}
        <div
          style={{
            flex: "1 1 0",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Live badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,59,92,0.1)",
              border: "1px solid rgba(255,59,92,0.3)",
              borderRadius: 6,
              padding: "6px 12px",
              marginBottom: 24,
            }}
          >
            <div className="xh-live-dot" />
            <span style={{ color: "#ff6b80", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>
              {liveModels.length} MODELOS EN VIVO AHORA
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.6rem, 6vw, 5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#fff",
              margin: "0 0 20px",
            }}
          >
            Descubre
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #e91e8c 0%, #ce93d8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              experiencias
            </span>
            <br />
            en vivo
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.58)",
              fontSize: "clamp(15px, 2vw, 18px)",
              lineHeight: 1.65,
              maxWidth: 480,
              margin: "0 0 36px",
            }}
          >
            Las mejores modelos del momento transmitiendo en tiempo real. Acceso directo a contenido exclusivo y shows privados.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="#modelos" className="xh-btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Explorar ahora
            </a>
            <a href="#en-vivo" className="xh-btn-outline">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Ver destacadas
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              marginTop: 48,
              paddingTop: 32,
              borderTop: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {[
              { value: "500+", label: "Modelos activas" },
              { value: "24/7", label: "Transmisiones en vivo" },
              { value: "100%", label: "Contenido exclusivo" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#fff",
                    margin: 0,
                    background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {value}
                </p>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, margin: 0, marginTop: 2 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: model grid */}
        <div
          style={{
            flex: "1 1 0",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(2, auto)",
              gap: 12,
              maxWidth: 520,
              marginLeft: "auto",
            }}
          >
            {/* Large featured card */}
            <div
              style={{ gridRow: "1 / 3" }}
              onClick={() => navigate(`/model/${featured.slug}`)}
            >
              <ModelAvatarLarge model={featured} />
            </div>
            {/* Two smaller cards */}
            {affiliateModels.slice(1, 3).map((m) => (
              <div
                key={m.id}
                onClick={() => navigate(`/model/${m.slug}`)}
                style={{ cursor: "pointer" }}
              >
                <ModelAvatar model={m} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: "linear-gradient(to bottom, transparent, #08080f)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
    </section>
  );
}

function ModelAvatarLarge({ model }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 20,
        overflow: "hidden",
        height: "100%",
        minHeight: 380,
        background: "linear-gradient(160deg, rgba(233,30,140,0.3) 0%, rgba(156,39,176,0.2) 100%)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 12px 48px rgba(233,30,140,0.2), 0 4px 16px rgba(0,0,0,0.5)",
      }}
    >
      {!imgError ? (
        <img
          src={model.heroImage || model.image}
          alt={model.name}
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 56, opacity: 0.3 }}>✦</span>
        </div>
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
        }}
      />
      <div style={{ position: "absolute", top: 14, left: 14 }}>
        {model.isLive && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255,59,92,0.92)",
              borderRadius: 5,
              padding: "4px 10px",
            }}
          >
            <div className="xh-live-dot" style={{ width: 7, height: 7 }} />
            <span style={{ fontSize: 11, fontWeight: 800, color: "#fff", letterSpacing: "0.08em" }}>EN VIVO</span>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 20 }}>
        <p style={{ color: "#fff", fontWeight: 800, fontSize: 18, margin: "0 0 4px", lineHeight: 1.2 }}>
          {model.name}
        </p>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, margin: "0 0 12px", lineHeight: 1.4 }}>
          {model.tagline}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
            👁 {model.viewers.toLocaleString()} viendo
          </span>
          <span
            style={{
              background: "linear-gradient(135deg, #e91e8c, #9c27b0)",
              borderRadius: 6,
              padding: "5px 12px",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Ver ahora →
          </span>
        </div>
      </div>
    </div>
  );
}
