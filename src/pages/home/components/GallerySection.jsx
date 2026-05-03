import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels } from "../../../data/affiliateModels";

function GalleryItem({ src, modelName, modelSlug, span }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  const gradient = useMemo(() => {
    const hue = ((modelName.charCodeAt(0) * 47) % 360);
    return `linear-gradient(160deg, hsla(${hue},70%,40%,0.35) 0%, hsla(${(hue + 40) % 360},60%,25%,0.25) 100%)`;
  }, [modelName]);

  return (
    <div
      className="xh-gallery-item"
      style={{
        gridColumn: span?.col ? `span ${span.col}` : "span 1",
        gridRow: span?.row ? `span ${span.row}` : "span 1",
        borderRadius: 14,
        overflow: "hidden",
        background: gradient,
        border: "1px solid rgba(255,255,255,0.07)",
        cursor: "pointer",
        minHeight: 200,
      }}
      onClick={() => navigate(`/model/${modelSlug}`)}
    >
      {!imgError ? (
        <img
          src={src}
          alt={modelName}
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            minHeight: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: gradient,
          }}
        >
          <span style={{ fontSize: 32, opacity: 0.3 }}>✦</span>
        </div>
      )}

      <div className="xh-gallery-overlay">
        <p style={{ color: "#fff", fontWeight: 800, fontSize: 15, margin: "0 0 8px" }}>
          {modelName}
        </p>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 6,
            padding: "5px 12px",
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          Ver landing →
        </span>
      </div>
    </div>
  );
}

const SPANS = [
  { col: 2, row: 2 },
  { col: 1, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 2 },
  { col: 1, row: 1 },
  { col: 2, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 2 },
  { col: 2, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 1 },
];

export default function GallerySection() {
  const allImages = useMemo(() => {
    const items = [];
    affiliateModels.forEach((model) => {
      model.galleryImages.forEach((src) => {
        items.push({ src, modelName: model.name, modelSlug: model.slug });
      });
    });
    return items.slice(0, 12);
  }, []);

  return (
    <section
      id="galeria"
      style={{
        background: "#08080f",
        padding: "72px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40, maxWidth: 560 }}>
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
            ✦ Galería
          </p>
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              margin: "0 0 12px",
              lineHeight: 1.1,
            }}
          >
            Las imágenes más{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              comentadas
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, margin: 0, lineHeight: 1.6 }}>
            Haz click en cualquier imagen para visitar el perfil de la modelo
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridAutoRows: "220px",
            gap: 10,
            gridAutoFlow: "dense",
          }}
          className="gallery-grid"
        >
          {allImages.map((item, i) => (
            <GalleryItem
              key={`${item.modelSlug}-${i}`}
              src={item.src}
              modelName={item.modelName}
              modelSlug={item.modelSlug}
              span={SPANS[i % SPANS.length]}
            />
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .gallery-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              grid-auto-rows: 200px !important;
            }
          }
          @media (max-width: 520px) {
            .gallery-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              grid-auto-rows: 160px !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
