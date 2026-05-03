import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels } from "../../../data/affiliateModels";

const FALLBACK = ["xh-fallback-0","xh-fallback-1","xh-fallback-2","xh-fallback-3",
  "xh-fallback-4","xh-fallback-5","xh-fallback-6","xh-fallback-7"];
const fb = (name) => FALLBACK[name.charCodeAt(0) % FALLBACK.length];

function GalleryItem({ src, modelName, modelSlug }) {
  const [imgErr, setImgErr] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="xh-gallery-item"
      onClick={() => navigate(`/model/${modelSlug}`)}
    >
      {!imgErr
        ? <img
            src={src}
            alt={modelName}
            onError={() => setImgErr(true)}
            style={{ width: "100%", display: "block" }}
          />
        : <div
            className={fb(modelName)}
            style={{
              width: "100%",
              /* Give fallbacks varied heights to preserve masonry feel */
              paddingBottom: "130%",
              position: "relative",
            }}
          >
            <span style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 56, fontWeight: 900, opacity: .08, color: "#fff",
              letterSpacing: "-.04em",
            }}>
              {modelName.split(" ").map(w => w[0]).join("")}
            </span>
          </div>
      }

      {/* Hover overlay */}
      <div className="xh-gallery-overlay">
        <p style={{
          color: "#fff", fontWeight: 800, fontSize: 15,
          margin: "0 0 10px", lineHeight: 1.2,
        }}>
          {modelName}
        </p>
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 5,
          background: "rgba(255,255,255,.1)",
          border: "1px solid rgba(255,255,255,.22)",
          borderRadius: 6, padding: "6px 14px",
          color: "#fff", fontSize: 12, fontWeight: 600,
        }}>
          Ver landing →
        </span>
      </div>
    </div>
  );
}

/* Build an expanded image list so the gallery is dense */
function buildImageList() {
  const items = [];
  affiliateModels.forEach(model => {
    // Add heroImage too for more variety
    if (model.heroImage) items.push({ src: model.heroImage, modelName: model.name, modelSlug: model.slug });
    model.galleryImages.forEach(src => items.push({ src, modelName: model.name, modelSlug: model.slug }));
  });
  // Interleave by model so no two consecutive images are from the same model
  const shuffled = [];
  const byModel = affiliateModels.map(m => items.filter(i => i.modelSlug === m.slug));
  let round = 0;
  while (shuffled.length < items.length && round < 20) {
    byModel.forEach(arr => { if (arr[round]) shuffled.push(arr[round]); });
    round++;
  }
  return shuffled.slice(0, 18);
}

export default function GallerySection() {
  const images = useMemo(buildImageList, []);

  return (
    <section
      id="galeria"
      style={{ background: "#08080f", padding: "80px clamp(20px, 5vw, 56px) 88px" }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 44 }}>
          <p style={{
            color: "#e91e8c", fontSize: 12, fontWeight: 700,
            letterSpacing: ".12em", textTransform: "uppercase", margin: "0 0 9px",
          }}>
            ✦ Galería editorial
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <h2 style={{
              color: "#fff",
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 900, letterSpacing: "-.03em",
              margin: 0, lineHeight: 1.08,
            }}>
              Las más{" "}
              <span style={{
                background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                comentadas
              </span>
            </h2>
            <p style={{ color: "rgba(255,255,255,.38)", fontSize: 13, margin: 0 }}>
              Click en una imagen para ver el perfil completo
            </p>
          </div>
        </div>

        {/* ── CSS Columns masonry ───────────────────────────── */}
        <div
          className="xh-masonry"
          style={{ columns: "4", columnGap: 12 }}
        >
          {images.map((item, i) => (
            <GalleryItem
              key={`${item.modelSlug}-${i}`}
              src={item.src}
              modelName={item.modelName}
              modelSlug={item.modelSlug}
            />
          ))}
        </div>

        {/* Responsive column count via style tag — cleaner than Tailwind breakpoints here */}
        <style>{`
          @media (max-width: 1100px) { .xh-masonry { columns: 3 !important; } }
          @media (max-width:  720px) { .xh-masonry { columns: 2 !important; } }
          @media (max-width:  420px) { .xh-masonry { columns: 1 !important; } }
        `}</style>
      </div>
    </section>
  );
}
