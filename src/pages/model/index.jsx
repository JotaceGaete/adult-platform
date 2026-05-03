import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { affiliateModels } from "../../data/affiliateModels";
import "../../pages/home/home.css";

function GalleryThumb({ src, alt }) {
  const [err, setErr] = useState(false);
  return (
    <div
      style={{
        borderRadius: 12,
        overflow: "hidden",
        aspectRatio: "1/1",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {!err ? (
        <img
          src={src}
          alt={alt}
          onError={() => setErr(true)}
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
            background: "linear-gradient(135deg, rgba(233,30,140,0.15), rgba(156,39,176,0.1))",
          }}
        >
          <span style={{ fontSize: 24, opacity: 0.3 }}>✦</span>
        </div>
      )}
    </div>
  );
}

function HeroImage({ model }) {
  const [err, setErr] = useState(false);
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 24,
        overflow: "hidden",
        aspectRatio: "16/9",
        background: "linear-gradient(160deg, rgba(233,30,140,0.2), rgba(156,39,176,0.15))",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 16px 64px rgba(233,30,140,0.2)",
      }}
    >
      {!err ? (
        <img
          src={model.heroImage || model.image}
          alt={model.name}
          onError={() => setErr(true)}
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
          <span style={{ fontSize: 64, opacity: 0.2 }}>✦</span>
        </div>
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
        }}
      />
      {model.isLive && (
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: "rgba(255,59,92,0.92)",
            borderRadius: 6,
            padding: "6px 14px",
          }}
        >
          <div className="xh-live-dot" style={{ width: 8, height: 8 }} />
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: "0.08em" }}>EN VIVO</span>
        </div>
      )}
    </div>
  );
}

function SimilarCard({ model }) {
  const [err, setErr] = useState(false);
  const navigate = useNavigate();
  return (
    <div
      style={{
        borderRadius: 16,
        overflow: "hidden",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        cursor: "pointer",
        transition: "transform 0.25s, box-shadow 0.25s",
      }}
      className="xh-model-card"
      onClick={() => navigate(`/model/${model.slug}`)}
    >
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        {!err ? (
          <img
            src={model.image}
            alt={model.name}
            onError={() => setErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, rgba(233,30,140,0.2), rgba(156,39,176,0.15))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 28, opacity: 0.3 }}>✦</span>
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)",
          }}
        />
        {model.isLive && (
          <div
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              background: "rgba(255,59,92,0.9)",
              borderRadius: 4,
              padding: "2px 7px",
            }}
          >
            <div className="xh-live-dot" style={{ width: 5, height: 5 }} />
            <span style={{ color: "#fff", fontSize: 9, fontWeight: 800, letterSpacing: "0.06em" }}>VIVO</span>
          </div>
        )}
        <div style={{ position: "absolute", bottom: 8, left: 10, right: 10 }}>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: 13, margin: 0 }}>{model.name}</p>
        </div>
      </div>
    </div>
  );
}

export default function ModelPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const model = affiliateModels.find((m) => m.slug === slug);

  if (!model) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#08080f",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          color: "#fff",
          padding: 24,
        }}
      >
        <span style={{ fontSize: 48 }}>✦</span>
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Modelo no encontrada</h1>
        <p style={{ color: "rgba(255,255,255,0.5)", margin: 0 }}>
          Este perfil no existe o fue removido.
        </p>
        <button className="xh-btn-primary" onClick={() => navigate("/")}>
          Volver al inicio
        </button>
      </div>
    );
  }

  const similar = affiliateModels.filter((m) => m.id !== model.id).slice(0, 4);

  return (
    <div style={{ background: "#08080f", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>
      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(8,8,15,0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.6)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            fontWeight: 500,
            padding: 0,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Inicio
        </button>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}>/</span>
        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>{model.name}</span>

        <Link
          to="/"
          style={{
            marginLeft: "auto",
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #e91e8c 0%, #9c27b0 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textDecoration: "none",
          }}
        >
          XSTREAM
        </Link>
      </nav>

      {/* Main content */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "48px 24px 80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 40,
            alignItems: "start",
          }}
          className="model-layout"
        >
          {/* Left column */}
          <div>
            <HeroImage model={model} />

            {/* Gallery */}
            {model.galleryImages && model.galleryImages.length > 0 && (
              <div style={{ marginTop: 32 }}>
                <h3
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    margin: "0 0 16px",
                  }}
                >
                  Galería
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 10,
                  }}
                >
                  {model.galleryImages.map((src, i) => (
                    <GalleryThumb key={i} src={src} alt={`${model.name} - imagen ${i + 1}`} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column — profile card */}
          <div style={{ position: "sticky", top: 80 }}>
            <div
              style={{
                borderRadius: 24,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                overflow: "hidden",
              }}
            >
              {/* Gradient top strip */}
              <div
                style={{
                  height: 6,
                  background: "linear-gradient(90deg, #e91e8c, #9c27b0)",
                }}
              />

              <div style={{ padding: 28 }}>
                {/* Status */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                  {model.isLive ? (
                    <>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          background: "rgba(255,59,92,0.12)",
                          border: "1px solid rgba(255,59,92,0.3)",
                          borderRadius: 6,
                          padding: "4px 10px",
                        }}
                      >
                        <div className="xh-live-dot" />
                        <span style={{ color: "#ff6b80", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
                          EN VIVO
                        </span>
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
                        {model.viewers.toLocaleString()} viendo
                      </span>
                    </>
                  ) : (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "rgba(0,200,150,0.08)",
                        border: "1px solid rgba(0,200,150,0.2)",
                        borderRadius: 6,
                        padding: "4px 10px",
                      }}
                    >
                      <div
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#00c896",
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ color: "#69ffda", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
                        DISPONIBLE
                      </span>
                    </div>
                  )}
                </div>

                <h1
                  style={{
                    color: "#fff",
                    fontSize: 28,
                    fontWeight: 900,
                    margin: "0 0 8px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {model.name}
                </h1>

                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, margin: "0 0 20px", lineHeight: 1.6 }}>
                  {model.tagline}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                  {model.tags.map((tag) => (
                    <span
                      key={tag}
                      className="xh-tag"
                      style={{
                        background: "rgba(233,30,140,0.1)",
                        color: "#f48fb1",
                        border: "1px solid rgba(233,30,140,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                    marginBottom: 24,
                  }}
                >
                  {[
                    { label: "Espectadores", value: model.viewers.toLocaleString() },
                    { label: "Estado", value: model.isLive ? "En vivo" : "Online" },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 4px" }}>
                        {label}
                      </p>
                      <p style={{ color: "#fff", fontSize: 15, fontWeight: 800, margin: 0 }}>{value}</p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="xh-btn-primary"
                  style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "15px" }}
                  onClick={() => {
                    if (model.affiliateUrl && model.affiliateUrl !== "#") {
                      window.open(model.affiliateUrl, "_blank", "noopener,noreferrer");
                    }
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  {model.isLive ? "Entrar al show" : "Ver perfil completo"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Similar models */}
        <div style={{ marginTop: 64 }}>
          <h3
            style={{
              color: "#fff",
              fontSize: 20,
              fontWeight: 800,
              margin: "0 0 24px",
              letterSpacing: "-0.02em",
            }}
          >
            También te puede gustar
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 14,
            }}
            className="similar-grid"
          >
            {similar.map((m) => (
              <SimilarCard key={m.id} model={m} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .model-layout {
            grid-template-columns: 1fr !important;
          }
          .similar-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}
