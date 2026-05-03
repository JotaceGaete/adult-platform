import React, { useRef, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { affiliateModels } from "../../../data/affiliateModels";

const FALLBACK = ["xh-fallback-0","xh-fallback-1","xh-fallback-2","xh-fallback-3",
  "xh-fallback-4","xh-fallback-5","xh-fallback-6","xh-fallback-7"];
const fb = (name) => FALLBACK[name.charCodeAt(0) % FALLBACK.length];

/* ─── Single magazine-cover card ────────────────────────── */
function ModelCard({ model, isActive }) {
  const [imgErr, setImgErr] = useState(false);
  const navigate = useNavigate();

  const tagColors = {
    Live:      { bg: "rgba(255,59,92,.18)",   color: "#ff8a9c", border: "rgba(255,59,92,.35)" },
    Top:       { bg: "rgba(255,180,0,.14)",   color: "#ffd54f", border: "rgba(255,180,0,.28)" },
    Premium:   { bg: "rgba(156,39,176,.15)",  color: "#ce93d8", border: "rgba(156,39,176,.3)" },
    Exclusivo: { bg: "rgba(233,30,140,.13)",  color: "#f48fb1", border: "rgba(233,30,140,.28)" },
    Nuevo:     { bg: "rgba(0,200,150,.12)",   color: "#69ffda", border: "rgba(0,200,150,.25)" },
    Trending:  { bg: "rgba(33,150,243,.13)",  color: "#80d8ff", border: "rgba(33,150,243,.28)" },
    Popular:   { bg: "rgba(255,152,0,.12)",   color: "#ffcc80", border: "rgba(255,152,0,.25)" },
    VIP:       { bg: "rgba(255,215,0,.12)",   color: "#ffe082", border: "rgba(255,215,0,.25)" },
  };

  return (
    <div
      className="xh-card"
      onClick={() => navigate(`/model/${model.slug}`)}
      style={{
        flexShrink: 0,
        width: "clamp(300px, 28vw, 400px)",
        height: "clamp(420px, 40vw, 560px)",
        borderRadius: 22,
        overflow: "hidden",
        position: "relative",
        border: `1px solid ${isActive ? "rgba(233,30,140,.35)" : "rgba(255,255,255,.07)"}`,
        boxShadow: isActive
          ? "0 16px 64px rgba(233,30,140,.28), 0 4px 20px rgba(0,0,0,.5)"
          : "0 8px 32px rgba(0,0,0,.4)",
        transition: "transform .35s ease, box-shadow .35s ease, border-color .35s ease",
        transform: isActive ? "scale(1)" : "scale(.93)",
        filter: isActive ? "none" : "brightness(.65)",
      }}
    >
      {/* Image */}
      {!imgErr
        ? <img src={model.image} alt={model.name} onError={() => setImgErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        : <div className={fb(model.name)} style={{ width: "100%", height: "100%" }}>
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ fontSize: 80, fontWeight: 900, opacity: .08, color: "#fff", letterSpacing: "-.04em" }}>
                {model.name.split(" ").map(w => w[0]).join("")}
              </span>
            </div>
          </div>
      }

      {/* Strong bottom gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.4) 40%, rgba(0,0,0,.05) 70%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* Top row: live badge + tags */}
      <div style={{
        position: "absolute", top: 16, left: 16, right: 16,
        display: "flex", alignItems: "flex-start", justifyContent: "space-between",
      }}>
        {model.isLive
          ? <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(255,59,92,.92)", borderRadius: 6, padding: "5px 11px",
            }}>
              <div className="xh-live-dot" style={{ width: 7, height: 7 }} />
              <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: ".08em" }}>EN VIVO</span>
            </div>
          : <div />
        }
        <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
          {model.tags.slice(0, 2).map(tag => {
            const c = tagColors[tag] || { bg: "rgba(255,255,255,.07)", color: "rgba(255,255,255,.6)", border: "rgba(255,255,255,.12)" };
            return (
              <span key={tag} className="xh-tag"
                style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}` }}>
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom overlay: name + info + CTA */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        padding: "0 22px 24px",
      }}>
        {/* Viewers */}
        <div style={{
          display: "flex", alignItems: "center", gap: 5, marginBottom: 8,
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="rgba(255,255,255,.5)">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          <span style={{ color: "rgba(255,255,255,.55)", fontSize: 12 }}>
            {model.viewers >= 1000 ? `${(model.viewers/1000).toFixed(1)}k` : model.viewers} viendo
          </span>
        </div>

        <h3 style={{
          color: "#fff", fontSize: "clamp(18px, 2.2vw, 24px)",
          fontWeight: 900, margin: "0 0 5px", letterSpacing: "-.025em",
        }}>
          {model.name}
        </h3>
        <p style={{
          color: "rgba(255,255,255,.55)", fontSize: 13,
          margin: "0 0 18px", lineHeight: 1.5,
          overflow: "hidden", display: "-webkit-box",
          WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
        }}>
          {model.tagline}
        </p>

        <button
          className="xh-btn-sm"
          style={{ width: "100%", justifyContent: "center", padding: "11px 18px", fontSize: 14 }}
          onClick={e => { e.stopPropagation(); navigate(`/model/${model.slug}`); }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Ver ahora
        </button>
      </div>
    </div>
  );
}

/* ─── Carousel ───────────────────────────────────────────── */
export default function CreatorCarousel() {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const CARD_GAP = 18;

  /* Detect which card is most centred */
  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0, bestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const cardCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) { bestDist = dist; bestIdx = i; }
    });
    setActiveIdx(bestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => track.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[0];
    const cardWidth = child ? child.offsetWidth + CARD_GAP : 420;
    track.scrollBy({ left: dir * cardWidth * 2, behavior: "smooth" });
  };

  return (
    <section id="modelos" style={{ background: "#08080f", padding: "80px 0 88px" }}>
      {/* Header */}
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 56px)",
        display: "flex", alignItems: "flex-end",
        justifyContent: "space-between",
        flexWrap: "wrap", gap: 16, marginBottom: 40,
      }}>
        <div>
          <p style={{
            color: "#e91e8c", fontSize: 12, fontWeight: 700,
            letterSpacing: ".12em", textTransform: "uppercase", margin: "0 0 9px",
          }}>
            ✦ Modelos destacadas
          </p>
          <h2 style={{
            color: "#fff",
            fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
            fontWeight: 900, letterSpacing: "-.03em",
            margin: 0, lineHeight: 1.08,
          }}>
            Las más populares{" "}
            <span style={{
              background: "linear-gradient(135deg, #e91e8c, #ce93d8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              del momento
            </span>
          </h2>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="xh-carousel-btn" onClick={() => scrollTo(-1)} aria-label="Anterior">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="xh-carousel-btn" onClick={() => scrollTo(1)} aria-label="Siguiente">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Track — padded so the first card isn't flush left */}
      <div style={{ position: "relative" }}>
        <div
          ref={trackRef}
          className="xh-carousel-track"
          style={{
            display: "flex",
            gap: CARD_GAP,
            overflowX: "auto",
            padding: `0 clamp(20px, 5vw, 56px) 12px`,
            scrollSnapType: "x mandatory",
            alignItems: "center",
          }}
        >
          {affiliateModels.map((model, i) => (
            <div key={model.id} style={{ scrollSnapAlign: "center" }}>
              <ModelCard model={model} isActive={i === activeIdx} />
            </div>
          ))}
          {/* Spacer so last card can reach centre */}
          <div style={{ flexShrink: 0, width: "clamp(20px, 5vw, 56px)" }} />
        </div>

        {/* Right fade */}
        <div aria-hidden="true" style={{
          position: "absolute", top: 0, right: 0,
          width: 120, height: "100%", pointerEvents: "none",
          background: "linear-gradient(to left, #08080f, transparent)",
        }} />
        {/* Left fade */}
        <div aria-hidden="true" style={{
          position: "absolute", top: 0, left: 0,
          width: 60, height: "100%", pointerEvents: "none",
          background: "linear-gradient(to right, #08080f, transparent)",
        }} />
      </div>

      {/* Dot indicators */}
      <div style={{
        display: "flex", justifyContent: "center",
        gap: 6, marginTop: 28,
      }}>
        {affiliateModels.map((_, i) => (
          <div
            key={i}
            onClick={() => {
              const track = trackRef.current;
              if (!track) return;
              const child = track.children[i];
              if (child) track.scrollTo({ left: child.offsetLeft - track.clientWidth / 2 + child.offsetWidth / 2, behavior: "smooth" });
            }}
            style={{
              width: i === activeIdx ? 22 : 6,
              height: 6, borderRadius: 3,
              background: i === activeIdx
                ? "linear-gradient(90deg, #e91e8c, #9c27b0)"
                : "rgba(255,255,255,.18)",
              transition: "width .3s ease, background .3s ease",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </section>
  );
}
