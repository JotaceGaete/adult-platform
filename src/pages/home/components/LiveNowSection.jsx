import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { liveModels, affiliateModels } from "../../../data/affiliateModels";

function LiveCard({ model }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      style={{
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        flexShrink: 0,
        width: 220,
      }}
      className="xh-model-card"
      onClick={() => navigate(`/model/${model.slug}`)}
    >
      {/* Image area */}
      <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}>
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
              background: "linear-gradient(160deg, rgba(233,30,140,0.3) 0%, rgba(156,39,176,0.2) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 36, opacity: 0.3 }}>✦</span>
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)",
          }}
        />

        {/* Live indicator */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "rgba(255,59,92,0.9)",
            borderRadius: 5,
            padding: "3px 8px",
          }}
        >
          <div className="xh-live-dot" style={{ width: 6, height: 6 }} />
          <span style={{ color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: "0.06em" }}>EN VIVO</span>
        </div>

        {/* Viewers */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(0,0,0,0.6)",
            borderRadius: 4,
            padding: "2px 7px",
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 10, fontWeight: 600 }}>
            {model.viewers >= 1000 ? `${(model.viewers / 1000).toFixed(1)}k` : model.viewers}
          </span>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ color: "#fff", fontWeight: 800, fontSize: 14, margin: "0 0 3px" }}>{model.name}</p>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 11,
            margin: "0 0 12px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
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
          Entrar
        </button>
      </div>
    </div>
  );
}

function OnlineCard({ model }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 18px",
        borderRadius: 16,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        cursor: "pointer",
        transition: "background 0.2s, border-color 0.2s",
      }}
      onClick={() => navigate(`/model/${model.slug}`)}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(233,30,140,0.07)";
        e.currentTarget.style.borderColor = "rgba(233,30,140,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          overflow: "hidden",
          flexShrink: 0,
          background: "linear-gradient(135deg, rgba(233,30,140,0.2), rgba(156,39,176,0.15))",
          position: "relative",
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
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 18, opacity: 0.4 }}>✦</span>
          </div>
        )}
        <div
          style={{
            position: "absolute",
            bottom: 2,
            right: 2,
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#00c896",
            border: "2px solid #08080f",
          }}
        />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 13, margin: 0 }}>{model.name}</p>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 11,
            margin: 0,
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {model.tagline}
        </p>
      </div>
      <span style={{ color: "#e91e8c", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>Ver →</span>
    </div>
  );
}

export default function LiveNowSection() {
  const live = liveModels;
  const online = affiliateModels.filter((m) => !m.isLive);

  return (
    <section
      id="en-vivo"
      style={{
        background: "#08080f",
        padding: "72px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 36,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255,59,92,0.1)",
                border: "1px solid rgba(255,59,92,0.25)",
                borderRadius: 6,
                padding: "4px 10px",
                marginBottom: 10,
              }}
            >
              <div className="xh-live-dot" />
              <span style={{ color: "#ff6b80", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em" }}>
                {live.length} EN VIVO AHORA MISMO
              </span>
            </div>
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
              Transmisiones{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ff3b5c, #e91e8c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                en vivo
              </span>
            </h2>
          </div>
        </div>

        {/* Two-column layout: live cards + online list */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 24,
            alignItems: "start",
          }}
          className="live-grid"
        >
          {/* Live cards horizontal scroll */}
          <div>
            <div
              className="xh-carousel-track"
              style={{
                display: "flex",
                gap: 14,
                overflowX: "auto",
                paddingBottom: 6,
              }}
            >
              {live.map((model) => (
                <LiveCard key={model.id} model={model} />
              ))}
            </div>
          </div>

          {/* Online now sidebar */}
          <div
            style={{
              borderRadius: 20,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00c896" }} />
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 700 }}>
                También disponibles
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {online.map((model) => (
                <OnlineCard key={model.id} model={model} />
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .live-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
