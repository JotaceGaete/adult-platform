import React from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels } from "../../../data/affiliateModels";

const editorialCards = [
  {
    id: "ranking",
    category: "Ranking",
    title: "Las 10 más vistas de la semana",
    description:
      "Descubre quiénes dominaron las transmisiones esta semana. Más de 50,000 espectadores eligieron a estas modelos como sus favoritas.",
    icon: "🏆",
    accent: "linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)",
    bg: "rgba(255,180,0,0.06)",
    border: "rgba(255,180,0,0.14)",
    tag: "Semanal",
    tagColor: "#ffd54f",
    tagBg: "rgba(255,180,0,0.12)",
    tagBorder: "rgba(255,180,0,0.25)",
    models: [0, 3, 7],
  },
  {
    id: "nuevas",
    category: "Nuevas",
    title: "Nuevas apariciones del mes",
    description:
      "Caras frescas que han sorprendido a la comunidad. Perfiles nuevos con shows originales y estilos únicos que están marcando tendencia.",
    icon: "✨",
    accent: "linear-gradient(135deg, #e91e8c 0%, #9c27b0 100%)",
    bg: "rgba(233,30,140,0.06)",
    border: "rgba(233,30,140,0.14)",
    tag: "Nuevo",
    tagColor: "#f48fb1",
    tagBg: "rgba(233,30,140,0.12)",
    tagBorder: "rgba(233,30,140,0.25)",
    models: [2, 6],
  },
  {
    id: "mas-vistas",
    category: "Top",
    title: "Las más vistas de todos los tiempos",
    description:
      "Perfiles históricos con millones de visitas acumuladas. Las creadores que han definido el estándar del contenido premium.",
    icon: "🔥",
    accent: "linear-gradient(135deg, #ff3b5c 0%, #ff8f00 100%)",
    bg: "rgba(255,59,92,0.06)",
    border: "rgba(255,59,92,0.14)",
    tag: "All time",
    tagColor: "#ff8a80",
    tagBg: "rgba(255,59,92,0.12)",
    tagBorder: "rgba(255,59,92,0.25)",
    models: [0, 3, 4, 7],
  },
];

function ModelMini({ model }) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        overflow: "hidden",
        border: "2px solid rgba(255,255,255,0.12)",
        flexShrink: 0,
        background: "rgba(233,30,140,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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
        <span style={{ fontSize: 10, opacity: 0.5 }}>✦</span>
      )}
    </div>
  );
}

function EditorialCard({ card }) {
  const navigate = useNavigate();
  const models = card.models.map((i) => affiliateModels[i]).filter(Boolean);

  return (
    <div
      className="xh-editorial-card"
      style={{
        borderRadius: 20,
        overflow: "hidden",
        background: card.bg,
        border: `1px solid ${card.border}`,
        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
      onClick={() => navigate("#modelos")}
    >
      {/* Gradient header */}
      <div
        style={{
          height: 8,
          background: card.accent,
        }}
      />

      <div style={{ padding: "24px 24px 28px" }}>
        {/* Category + icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <span
            className="xh-tag"
            style={{
              background: card.tagBg,
              color: card.tagColor,
              border: `1px solid ${card.tagBorder}`,
            }}
          >
            {card.tag}
          </span>
          <span style={{ fontSize: 24 }}>{card.icon}</span>
        </div>

        <h3
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: 800,
            margin: "0 0 10px",
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
          }}
        >
          {card.title}
        </h3>

        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 13,
            margin: "0 0 20px",
            lineHeight: 1.65,
          }}
        >
          {card.description}
        </p>

        {/* Featured models */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: -6 }}>
            <div style={{ display: "flex" }}>
              {models.slice(0, 4).map((m, i) => (
                <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -8 }}>
                  <ModelMini model={m} />
                </div>
              ))}
            </div>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginLeft: 8 }}>
              +{models.length} modelos
            </span>
          </div>
          <span style={{ color: card.tagColor, fontSize: 13, fontWeight: 700 }}>
            Ver ranking →
          </span>
        </div>
      </div>
    </div>
  );
}

export default function EditorialSection() {
  return (
    <section
      id="editorial"
      style={{
        background: "#08080f",
        padding: "72px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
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
            ✦ Editorial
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
            Tendencias y{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              rankings
            </span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="editorial-grid"
        >
          {editorialCards.map((card) => (
            <EditorialCard key={card.id} card={card} />
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .editorial-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 600px) {
            .editorial-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
