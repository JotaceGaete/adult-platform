import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { liveModels, affiliateModels } from "../../../data/affiliateModels";

const FALLBACK = ["xh-fallback-0","xh-fallback-1","xh-fallback-2","xh-fallback-3",
  "xh-fallback-4","xh-fallback-5","xh-fallback-6","xh-fallback-7"];
const fb = (name) => FALLBACK[name.charCodeAt(0) % FALLBACK.length];

function LiveCard({ model }) {
  const [imgErr, setImgErr] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="xh-card"
      onClick={() => navigate(`/model/${model.slug}`)}
      style={{
        flexShrink: 0,
        width: "clamp(240px, 22vw, 320px)",
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        border: "1px solid rgba(255,59,92,.25)",
        boxShadow: "0 4px 24px rgba(0,0,0,.4), 0 0 0 1px rgba(255,59,92,.1)",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        {!imgErr
          ? <img src={model.image} alt={model.name} onError={() => setImgErr(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top",
                transition: "transform .4s ease" }} />
          : <div className={fb(model.name)} style={{ width: "100%", height: "100%" }}>
              <div style={{
                width: "100%", height: "100%",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontSize: 60, fontWeight: 900, opacity: .08, color: "#fff" }}>
                  {model.name.split(" ").map(w => w[0]).join("")}
                </span>
              </div>
            </div>
        }
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,.88) 0%, transparent 55%)",
          pointerEvents: "none",
        }} />

        {/* Live badge */}
        <div style={{
          position: "absolute", top: 12, left: 12,
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "rgba(255,59,92,.9)", borderRadius: 6, padding: "4px 10px",
        }}>
          <div className="xh-live-dot" style={{ width: 7, height: 7 }} />
          <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: ".07em" }}>EN VIVO</span>
        </div>

        {/* Viewers */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          display: "flex", alignItems: "center", gap: 4,
          background: "rgba(0,0,0,.6)", backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          borderRadius: 5, padding: "3px 8px",
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(255,255,255,.75)">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          <span style={{ color: "rgba(255,255,255,.8)", fontSize: 10, fontWeight: 700 }}>
            {model.viewers >= 1000 ? `${(model.viewers/1000).toFixed(1)}k` : model.viewers}
          </span>
        </div>

        {/* Bottom info */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 16px 16px",
        }}>
          <p style={{ color: "#fff", fontWeight: 800, fontSize: 17, margin: "0 0 4px" }}>
            {model.name}
          </p>
          <p style={{
            color: "rgba(255,255,255,.5)", fontSize: 12,
            margin: "0 0 14px", lineHeight: 1.4,
            overflow: "hidden", display: "-webkit-box",
            WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
          }}>
            {model.tagline}
          </p>
          <button
            className="xh-btn-sm"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={e => { e.stopPropagation(); navigate(`/model/${model.slug}`); }}
          >
            Entrar al show
          </button>
        </div>
      </div>
    </div>
  );
}

/* Small "online" pill for the strip at bottom */
function OnlinePill({ model }) {
  const [imgErr, setImgErr] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/model/${model.slug}`)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 9,
        padding: "6px 14px 6px 6px",
        borderRadius: 40,
        background: "rgba(255,255,255,.04)",
        border: "1px solid rgba(255,255,255,.08)",
        cursor: "pointer", flexShrink: 0,
        transition: "background .2s, border-color .2s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(233,30,140,.08)";
        e.currentTarget.style.borderColor = "rgba(233,30,140,.2)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "rgba(255,255,255,.04)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,.08)";
      }}
    >
      <div style={{
        width: 30, height: 30, borderRadius: "50%",
        overflow: "hidden", flexShrink: 0,
        background: "rgba(0,200,150,.15)",
        position: "relative",
      }}>
        {!imgErr
          ? <img src={model.image} alt={model.name} onError={() => setImgErr(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div className={fb(model.name)} style={{ width: "100%", height: "100%" }} />
        }
        <div style={{
          position: "absolute", bottom: 1, right: 1,
          width: 8, height: 8, borderRadius: "50%",
          background: "#00c896", border: "1.5px solid #08080f",
        }} />
      </div>
      <span style={{ color: "rgba(255,255,255,.75)", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
        {model.name}
      </span>
    </div>
  );
}

export default function LiveNowSection() {
  const online = affiliateModels.filter(m => !m.isLive);

  return (
    <section id="en-vivo" style={{ background: "#08080f", padding: "80px 0 88px" }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 56px)",
      }}>
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between", flexWrap: "wrap",
          gap: 12, marginBottom: 40,
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(255,59,92,.1)", border: "1px solid rgba(255,59,92,.25)",
              borderRadius: 6, padding: "5px 12px", marginBottom: 10,
            }}>
              <div className="xh-live-dot" />
              <span style={{ color: "#ff6b80", fontSize: 11, fontWeight: 700, letterSpacing: ".1em" }}>
                {liveModels.length} TRANSMISIONES ACTIVAS
              </span>
            </div>
            <h2 style={{
              color: "#fff",
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 900, letterSpacing: "-.03em",
              margin: 0, lineHeight: 1.08,
            }}>
              En vivo{" "}
              <span style={{
                background: "linear-gradient(135deg, #ff3b5c, #e91e8c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                ahora mismo
              </span>
            </h2>
          </div>
          <a href="#modelos" className="xh-btn-ghost">
            Ver todas →
          </a>
        </div>

        {/* Live cards */}
        <div
          className="xh-carousel-track"
          style={{
            display: "flex", gap: 16,
            overflowX: "auto", paddingBottom: 8,
          }}
        >
          {liveModels.map(model => (
            <LiveCard key={model.id} model={model} />
          ))}
        </div>

        {/* Online strip */}
        {online.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <p style={{
              color: "rgba(255,255,255,.35)", fontSize: 11, fontWeight: 700,
              letterSpacing: ".1em", textTransform: "uppercase",
              margin: "0 0 14px",
            }}>
              También disponibles
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {online.map(model => (
                <OnlinePill key={model.id} model={model} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
