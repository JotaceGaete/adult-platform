import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels } from "../../../data/affiliateModels";

function ModelCard({ model }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  const tagColors = {
    Live: { bg: "rgba(255,59,92,0.15)", color: "#ff6b80", border: "rgba(255,59,92,0.3)" },
    Top: { bg: "rgba(255,180,0,0.12)", color: "#ffd54f", border: "rgba(255,180,0,0.25)" },
    Premium: { bg: "rgba(156,39,176,0.15)", color: "#ce93d8", border: "rgba(156,39,176,0.3)" },
    Exclusivo: { bg: "rgba(233,30,140,0.12)", color: "#f48fb1", border: "rgba(233,30,140,0.25)" },
    Nuevo: { bg: "rgba(0,200,150,0.12)", color: "#69ffda", border: "rgba(0,200,150,0.25)" },
    Trending: { bg: "rgba(33,150,243,0.12)", color: "#80d8ff", border: "rgba(33,150,243,0.25)" },
    Popular: { bg: "rgba(255,152,0,0.12)", color: "#ffcc80", border: "rgba(255,152,0,0.25)" },
    VIP: { bg: "rgba(255,215,0,0.12)", color: "#ffe082", border: "rgba(255,215,0,0.25)" },
    default: { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)", border: "rgba(255,255,255,0.12)" },
  };

  return (
    <div
      className="xh-model-card"
      style={{
        flexShrink: 0,
        width: 270,
        borderRadius: 20,
        overflow: "hidden",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
        cursor: "pointer",
      }}
      onClick={() => navigate(`/model/${model.slug}`)}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        {!imgError ? (
          <img
            src={model.image}
            alt={model.name}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(160deg, rgba(233,30,140,0.25) 0%, rgba(156,39,176,0.15) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 48, opacity: 0.3 }}>✦</span>
          </div>
        )}

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%)",
          }}
        />

        {/* Live badge */}
        {model.isLive && (
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              background: "rgba(255,59,92,0.92)",
              borderRadius: 5,
              padding: "3px 9px",
            }}
          >
            <div className="xh-live-dot" style={{ width: 6, height: 6 }} />
            <span style={{ fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: "0.08em" }}>EN VIVO</span>
          </div>
        )}

        {/* Tags */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            alignItems: "flex-end",
          }}
        >
          {model.tags.slice(0, 2).map((tag) => {
            const c = tagColors[tag] || tagColors.default;
            return (
              <span
                key={tag}
                className="xh-tag"
                style={{
                  background: c.bg,
                  color: c.color,
                  border: `1px solid ${c.border}`,
                }}
              >
                {tag}
              </span>
            );
          })}
        </div>

        {/* Viewer count */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 12,
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(6px)",
            borderRadius: 5,
            padding: "3px 8px",
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)" stroke="none">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.75)", fontWeight: 600 }}>
            {model.viewers >= 1000
              ? `${(model.viewers / 1000).toFixed(1)}k`
              : model.viewers}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "14px 16px 16px" }}>
        <p style={{ color: "#fff", fontWeight: 800, fontSize: 16, margin: "0 0 4px" }}>
          {model.name}
        </p>
        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 12,
            margin: "0 0 14px",
            lineHeight: 1.5,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {model.tagline}
        </p>
        <button
          className="xh-btn-sm"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/model/${model.slug}`);
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Ver ahora
        </button>
      </div>
    </div>
  );
}

export default function CreatorCarousel() {
  const trackRef = useRef(null);
  const CARD_WIDTH = 282; // card + gap

  const scrollBy = (dir) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: dir * CARD_WIDTH * 2, behavior: "smooth" });
    }
  };

  return (
    <section
      id="modelos"
      style={{
        background: "#08080f",
        padding: "72px 0 80px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 32,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <p
              style={{
                color: "#e91e8c",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                margin: "0 0 8px",
              }}
            >
              ✦ Modelos destacadas
            </p>
            <h2
              style={{
                color: "#fff",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Las más populares
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                del momento
              </span>
            </h2>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              className="xh-carousel-btn"
              onClick={() => scrollBy(-1)}
              aria-label="Anterior"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="xh-carousel-btn"
              onClick={() => scrollBy(1)}
              aria-label="Siguiente"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Track */}
        <div style={{ position: "relative" }}>
          <div
            ref={trackRef}
            className="xh-carousel-track"
            style={{
              display: "flex",
              gap: 14,
              overflowX: "auto",
              paddingBottom: 8,
              scrollSnapType: "x mandatory",
            }}
          >
            {affiliateModels.map((model) => (
              <div key={model.id} style={{ scrollSnapAlign: "start" }}>
                <ModelCard model={model} />
              </div>
            ))}
          </div>
          {/* Left / right fade masks */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 80,
              height: "100%",
              background: "linear-gradient(to left, #08080f, transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </section>
  );
}
