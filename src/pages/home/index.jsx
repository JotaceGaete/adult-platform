/**
 * HOME PAGE — completely self-contained, no sub-component imports.
 * All sections defined inline so there is no stale-import surface area.
 */
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { affiliateModels, liveModels } from "../../data/affiliateModels";

/* ── Fallback gradient classes (injected via STYLES) ── */
const FB = ["xhf0","xhf1","xhf2","xhf3","xhf4","xhf5","xhf6","xhf7"];
const fb = (name) => FB[name.charCodeAt(0) % FB.length];

/* ── Initials from name ─────────────────────────────── */
const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2);

/* ═══════════════════════════════════════════════════════
   EMBEDDED STYLES — no external CSS file dependency
   ═══════════════════════════════════════════════════════ */
const STYLES = `
/* ── Keyframes ── */
@keyframes xhLP { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:.7;transform:scale(.85)} }
@keyframes xhGF { 0%,100%{transform:translateY(0)scale(1);opacity:.55}50%{transform:translateY(-18px)scale(1.04);opacity:.75} }

/* ── Live dot ── */
.xh-dot{width:8px;height:8px;border-radius:50%;background:#ff3b5c;flex-shrink:0;animation:xhLP 1.4s ease-in-out infinite}

/* ── Glow orb ── */
.xh-orb{animation:xhGF 7s ease-in-out infinite}

/* ── Buttons ── */
.xh-bp{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:12px;border:none;background:linear-gradient(135deg,#e91e8c 0%,#9c27b0 100%);color:#fff;font-size:15px;font-weight:700;cursor:pointer;text-decoration:none;transition:opacity .2s,transform .2s,box-shadow .2s;white-space:nowrap;box-shadow:0 4px 24px rgba(233,30,140,.35)}
.xh-bp:hover{opacity:.9;transform:translateY(-2px);box-shadow:0 8px 32px rgba(233,30,140,.5)}
.xh-bo{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05);color:#fff;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none;transition:border-color .2s,background .2s,transform .2s;white-space:nowrap}
.xh-bo:hover{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.09);transform:translateY(-1px)}
.xh-bs{display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:8px;border:none;background:linear-gradient(135deg,#e91e8c 0%,#9c27b0 100%);color:#fff;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;transition:opacity .2s,transform .2s;white-space:nowrap}
.xh-bs:hover{opacity:.9;transform:translateY(-1px)}
.xh-bg{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:transparent;color:rgba(255,255,255,.7);font-size:13px;font-weight:500;cursor:pointer;text-decoration:none;transition:border-color .2s,color .2s,background .2s;white-space:nowrap}
.xh-bg:hover{border-color:rgba(255,255,255,.3);color:#fff;background:rgba(255,255,255,.06)}

/* ── Nav link ── */
.xh-nl{color:rgba(255,255,255,.6);text-decoration:none;font-size:14px;font-weight:500;transition:color .2s}
.xh-nl:hover{color:#fff}

/* ── Carousel ── */
.xh-tr{scrollbar-width:none;-ms-overflow-style:none}
.xh-tr::-webkit-scrollbar{display:none}
.xh-cb{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#fff;cursor:pointer;transition:background .2s,border-color .2s,transform .2s;flex-shrink:0}
.xh-cb:hover{background:rgba(233,30,140,.2);border-color:rgba(233,30,140,.5);transform:scale(1.06)}
.xh-cb:disabled{opacity:.3;cursor:not-allowed;transform:none}

/* ── Model card ── */
.xh-mc{transition:transform .35s ease,box-shadow .35s ease;cursor:pointer}
.xh-mc:hover{transform:translateY(-7px)!important;box-shadow:0 28px 72px rgba(233,30,140,.3)!important}

/* ── Gallery ── */
.xh-gi{break-inside:avoid;margin-bottom:12px;border-radius:14px;overflow:hidden;position:relative;cursor:pointer;display:block}
.xh-gi img{width:100%;display:block;transition:transform .5s ease}
.xh-gi:hover img{transform:scale(1.05)}
.xh-gio{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.25) 50%,transparent 100%);opacity:0;transition:opacity .3s ease;display:flex;flex-direction:column;justify-content:flex-end;padding:18px}
.xh-gi:hover .xh-gio{opacity:1}

/* ── Editorial ── */
.xh-ec{transition:transform .3s ease,box-shadow .3s ease;cursor:pointer}
.xh-ec:hover{transform:translateY(-5px);box-shadow:0 20px 56px rgba(0,0,0,.45)!important}

/* ── Fallback gradients ── */
.xhf0{background:linear-gradient(160deg,#1a0a2e 0%,#16213e 45%,#0f3460 100%)}
.xhf1{background:linear-gradient(160deg,#2d001a 0%,#1a000e 45%,#4a0030 100%)}
.xhf2{background:linear-gradient(160deg,#0a1628 0%,#0d2137 45%,#162d4d 100%)}
.xhf3{background:linear-gradient(160deg,#1c0a2e 0%,#2d1545 45%,#1a0a22 100%)}
.xhf4{background:linear-gradient(160deg,#280020 0%,#3d0030 45%,#5a0045 100%)}
.xhf5{background:linear-gradient(160deg,#1a0a14 0%,#2d1020 45%,#400015 100%)}
.xhf6{background:linear-gradient(160deg,#090d1f 0%,#0e1a38 45%,#1a2a50 100%)}
.xhf7{background:linear-gradient(160deg,#1a0528 0%,#2e0e40 45%,#190524 100%)}

/* ── Tag badge ── */
.xh-tag{display:inline-block;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}

/* ── Responsive ── */
@media(max-width:900px){
  .xh-hero-grid{flex-direction:column!important}
  .xh-hero-img{display:none!important}
  .xh-masonry{columns:2!important}
  .xh-ed-grid{grid-template-columns:repeat(2,1fr)!important}
}
@media(max-width:600px){
  .xh-masonry{columns:1!important}
  .xh-ed-grid{grid-template-columns:1fr!important}
  .xh-footer-row{flex-direction:column!important;align-items:flex-start!important}
}
`;

/* ═══════════════════════════════════════════════════════
   SHARED HELPERS
   ═══════════════════════════════════════════════════════ */
function Img({ src, name, style, imgStyle, className }) {
  const [err, setErr] = useState(false);
  return (
    <div style={style} className={`${!err ? "" : fb(name)} ${className || ""}`}>
      {!err
        ? <img src={src} alt={name} onError={() => setErr(true)} style={imgStyle || { width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 52, fontWeight: 900, opacity: .08, color: "#fff", letterSpacing: "-.04em" }}>{initials(name)}</span>
          </div>
      }
    </div>
  );
}

const LIVE_BADGE = (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,59,92,.92)", borderRadius: 6, padding: "4px 10px" }}>
    <div className="xh-dot" style={{ width: 7, height: 7 }} />
    <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: ".08em" }}>EN VIVO</span>
  </div>
);

const G_TEXT = { background: "linear-gradient(135deg,#e91e8c,#ce93d8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

/* ═══════════════════════════════════════════════════════
   1. NAVBAR
   ═══════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 clamp(20px,5vw,56px)",
      transition: "background .3s,backdrop-filter .3s,border-color .3s",
      background: scrolled ? "rgba(8,8,15,.93)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,.08)" : "transparent"}`,
    }}>
      <Link to="/" style={{ textDecoration: "none", flexShrink: 0 }}>
        <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-.04em", ...G_TEXT }}>XSTREAM</span>
      </Link>
      <div className="hidden sm:flex" style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {[["#modelos","Modelos"],["#en-vivo","En vivo"],["#galeria","Galería"],["#editorial","Ranking"]].map(([h,l]) =>
          <a key={h} href={h} className="xh-nl">{l}</a>
        )}
      </div>
      <a href="#modelos" className="xh-bs">Explorar ahora</a>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════
   2. HERO — 2-column: text left / image right
   ═══════════════════════════════════════════════════════ */
function Hero() {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const featured = [...affiliateModels].sort((a, b) => b.viewers - a.viewers)[0];
  const strip = liveModels.slice(0, 5);

  useEffect(() => { const t = setTimeout(() => setMounted(true), 60); return () => clearTimeout(t); }, []);

  return (
    <section style={{
      position: "relative", minHeight: "100vh", background: "#08080f",
      display: "flex", alignItems: "center", paddingTop: 64, overflow: "hidden",
    }}>
      {/* Background glow orbs */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <div className="xh-orb" style={{ position: "absolute", top: "10%", left: "-8%", width: "50vw", maxWidth: 600, height: "50vw", maxHeight: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(233,30,140,.18) 0%,transparent 65%)", filter: "blur(40px)" }} />
        <div className="xh-orb" style={{ position: "absolute", top: "35%", right: "5%", width: "35vw", maxWidth: 440, height: "35vw", maxHeight: 440, borderRadius: "50%", background: "radial-gradient(circle,rgba(156,39,176,.14) 0%,transparent 65%)", filter: "blur(40px)", animationDelay: "3.5s" }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.016) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 70% at 40% 50%,black 20%,transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 40% 50%,black 20%,transparent 100%)",
        }} />
      </div>

      {/* 2-column grid */}
      <div className="xh-hero-grid" style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: 1400, margin: "0 auto",
        padding: "clamp(64px,8vw,100px) clamp(20px,5vw,56px)",
        display: "flex", alignItems: "center", gap: "clamp(32px,5vw,80px)",
        opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(20px)",
        transition: "opacity .65s ease,transform .65s ease",
      }}>

        {/* ── LEFT: text ── */}
        <div style={{ flex: "1 1 0", minWidth: 0 }}>
          {/* Live pill */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,59,92,.12)", border: "1px solid rgba(255,59,92,.35)", borderRadius: 6, padding: "6px 14px", marginBottom: 28 }}>
            <div className="xh-dot" />
            <span style={{ color: "#ff6b80", fontSize: 12, fontWeight: 700, letterSpacing: ".1em" }}>{liveModels.length} MODELOS EN VIVO AHORA</span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: "clamp(3.2rem,7.5vw,6.2rem)", fontWeight: 900, lineHeight: .95, letterSpacing: "-.04em", color: "#fff", margin: "0 0 24px" }}>
            Descubre<br />
            <span style={G_TEXT}>experiencias</span><br />
            en vivo
          </h1>

          <p style={{ color: "rgba(255,255,255,.52)", fontSize: "clamp(15px,2vw,18px)", lineHeight: 1.65, maxWidth: 460, margin: "0 0 40px" }}>
            Las mejores modelos transmitiendo en tiempo real. Shows privados y contenido exclusivo disponibles ahora mismo.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a href="#modelos" className="xh-bp" style={{ fontSize: 16, padding: "16px 34px" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              Explorar ahora
            </a>
            <a href="#en-vivo" className="xh-bo" style={{ fontSize: 16, padding: "16px 34px" }}>Ver en vivo</a>
          </div>

          {/* Live model strip */}
          <div style={{ marginTop: 52, display: "flex", alignItems: "center", gap: 14, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,.07)" }}>
            <div style={{ display: "flex" }}>
              {strip.map((m, i) => (
                <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -10, zIndex: strip.length - i, position: "relative" }}>
                  <Img
                    src={m.image} name={m.name}
                    style={{ width: 38, height: 38, borderRadius: "50%", overflow: "hidden", border: "2px solid #08080f", flexShrink: 0 }}
                    imgStyle={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
            <div>
              <p style={{ color: "#fff", fontSize: 13, fontWeight: 700, margin: 0 }}>{strip.slice(0,3).map(m => m.name.split(" ")[0]).join(", ")} y más</p>
              <p style={{ color: "rgba(255,255,255,.38)", fontSize: 12, margin: "2px 0 0" }}>Transmitiendo ahora mismo</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: featured model card ── */}
        <div className="xh-hero-img" style={{ flex: "0 0 clamp(280px,38vw,440px)", maxWidth: 440 }}>
          <div
            className="xh-mc"
            onClick={() => navigate(`/model/${featured.slug}`)}
            style={{
              borderRadius: 24, overflow: "hidden", position: "relative",
              height: "clamp(420px,52vw,600px)",
              border: "1px solid rgba(233,30,140,.3)",
              boxShadow: "0 20px 80px rgba(233,30,140,.25), 0 4px 20px rgba(0,0,0,.6)",
            }}
          >
            <Img
              src={featured.heroImage || featured.image}
              name={featured.name}
              style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
              imgStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
            />
            {/* Gradient overlay */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,.85) 0%,rgba(0,0,0,.15) 55%,transparent 100%)", pointerEvents: "none" }} />
            {/* Top: live badge */}
            <div style={{ position: "absolute", top: 16, left: 16 }}>{LIVE_BADGE}</div>
            {/* Viewer count */}
            <div style={{ position: "absolute", top: 16, right: 16, display: "flex", alignItems: "center", gap: 4, background: "rgba(0,0,0,.6)", backdropFilter: "blur(6px)", borderRadius: 5, padding: "3px 9px" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(255,255,255,.75)"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
              <span style={{ color: "rgba(255,255,255,.8)", fontSize: 10, fontWeight: 700 }}>{(featured.viewers/1000).toFixed(1)}k</span>
            </div>
            {/* Bottom info */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 22px 24px" }}>
              <p style={{ color: "#fff", fontSize: 22, fontWeight: 900, margin: "0 0 6px", letterSpacing: "-.025em" }}>{featured.name}</p>
              <p style={{ color: "rgba(255,255,255,.55)", fontSize: 13, margin: "0 0 16px", lineHeight: 1.4 }}>{featured.tagline}</p>
              <button className="xh-bs" style={{ width: "100%", justifyContent: "center", fontSize: 14, padding: "12px" }}
                onClick={e => { e.stopPropagation(); navigate(`/model/${featured.slug}`); }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                Ver ahora
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(to top,#08080f,transparent)", zIndex: 1, pointerEvents: "none" }} />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   3. CREATOR CAROUSEL — large magazine cards
   ═══════════════════════════════════════════════════════ */
const TAG_COLORS = {
  Live:      { bg:"rgba(255,59,92,.18)",  color:"#ff8a9c", border:"rgba(255,59,92,.35)" },
  Top:       { bg:"rgba(255,180,0,.14)",  color:"#ffd54f", border:"rgba(255,180,0,.28)" },
  Premium:   { bg:"rgba(156,39,176,.15)", color:"#ce93d8", border:"rgba(156,39,176,.3)" },
  Exclusivo: { bg:"rgba(233,30,140,.13)", color:"#f48fb1", border:"rgba(233,30,140,.28)" },
  Nuevo:     { bg:"rgba(0,200,150,.12)",  color:"#69ffda", border:"rgba(0,200,150,.25)" },
  Trending:  { bg:"rgba(33,150,243,.13)", color:"#80d8ff", border:"rgba(33,150,243,.28)" },
  Popular:   { bg:"rgba(255,152,0,.12)",  color:"#ffcc80", border:"rgba(255,152,0,.25)" },
  VIP:       { bg:"rgba(255,215,0,.12)",  color:"#ffe082", border:"rgba(255,215,0,.25)" },
};
const DEFAULT_TAG = { bg:"rgba(255,255,255,.07)", color:"rgba(255,255,255,.6)", border:"rgba(255,255,255,.12)" };

function CarouselCard({ model, isActive }) {
  const navigate = useNavigate();
  return (
    <div
      className="xh-mc"
      onClick={() => navigate(`/model/${model.slug}`)}
      style={{
        flexShrink: 0,
        width: "clamp(290px,27vw,390px)",
        height: "clamp(400px,38vw,540px)",
        borderRadius: 22, overflow: "hidden", position: "relative",
        border: `1px solid ${isActive ? "rgba(233,30,140,.4)" : "rgba(255,255,255,.07)"}`,
        boxShadow: isActive ? "0 16px 64px rgba(233,30,140,.28),0 4px 20px rgba(0,0,0,.5)" : "0 8px 32px rgba(0,0,0,.4)",
        transform: isActive ? "scale(1)" : "scale(.92)",
        filter: isActive ? "none" : "brightness(.6)",
        transition: "transform .35s ease,filter .35s ease,box-shadow .35s ease,border-color .35s ease",
      }}
    >
      <Img
        src={model.image} name={model.name}
        style={{ position: "absolute", inset: 0 }}
        imgStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.35) 45%,transparent 100%)", pointerEvents: "none" }} />

      {/* Top */}
      <div style={{ position: "absolute", top: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {model.isLive ? LIVE_BADGE : <div />}
        <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
          {model.tags.slice(0, 2).map(t => {
            const c = TAG_COLORS[t] || DEFAULT_TAG;
            return <span key={t} className="xh-tag" style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}` }}>{t}</span>;
          })}
        </div>
      </div>

      {/* Bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 7 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(255,255,255,.5)"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
          <span style={{ color: "rgba(255,255,255,.55)", fontSize: 11 }}>{model.viewers >= 1000 ? `${(model.viewers/1000).toFixed(1)}k` : model.viewers} viendo</span>
        </div>
        <p style={{ color: "#fff", fontSize: "clamp(17px,2vw,22px)", fontWeight: 900, margin: "0 0 5px", letterSpacing: "-.025em" }}>{model.name}</p>
        <p style={{ color: "rgba(255,255,255,.5)", fontSize: 12, margin: "0 0 16px", lineHeight: 1.45, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{model.tagline}</p>
        <button className="xh-bs" style={{ width: "100%", justifyContent: "center", padding: "11px", fontSize: 13 }}
          onClick={e => { e.stopPropagation(); navigate(`/model/${model.slug}`); }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
          Ver ahora
        </button>
      </div>
    </div>
  );
}

function Carousel() {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const onScroll = useCallback(() => {
    const t = trackRef.current; if (!t) return;
    const center = t.scrollLeft + t.clientWidth / 2;
    let bi = 0, bd = Infinity;
    Array.from(t.children).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < bd) { bd = d; bi = i; }
    });
    setActiveIdx(bi);
  }, []);

  useEffect(() => {
    const t = trackRef.current; if (!t) return;
    t.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => t.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const scroll = (dir) => {
    const t = trackRef.current; if (!t) return;
    const c = t.children[0];
    t.scrollBy({ left: dir * ((c ? c.offsetWidth : 380) + 18) * 2, behavior: "smooth" });
  };

  const scrollToIdx = (i) => {
    const t = trackRef.current; if (!t) return;
    const c = t.children[i]; if (!c) return;
    t.scrollTo({ left: c.offsetLeft - t.clientWidth / 2 + c.offsetWidth / 2, behavior: "smooth" });
  };

  return (
    <section id="modelos" style={{ background: "#08080f", padding: "80px 0 88px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,56px)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
          <div>
            <p style={{ color: "#e91e8c", fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", margin: "0 0 9px" }}>✦ Modelos destacadas</p>
            <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 900, letterSpacing: "-.03em", margin: 0, lineHeight: 1.08 }}>
              Las más populares{" "}<span style={G_TEXT}>del momento</span>
            </h2>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="xh-cb" onClick={() => scroll(-1)} aria-label="Anterior">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <button className="xh-cb" onClick={() => scroll(1)} aria-label="Siguiente">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <div ref={trackRef} className="xh-tr" style={{ display: "flex", gap: 18, overflowX: "auto", padding: `0 clamp(20px,5vw,56px) 12px`, scrollSnapType: "x mandatory", alignItems: "center" }}>
          {affiliateModels.map((m, i) => (
            <div key={m.id} style={{ scrollSnapAlign: "center" }}>
              <CarouselCard model={m} isActive={i === activeIdx} />
            </div>
          ))}
          <div style={{ flexShrink: 0, width: "clamp(20px,5vw,56px)" }} />
        </div>
        <div aria-hidden="true" style={{ position: "absolute", top: 0, right: 0, width: 120, height: "100%", background: "linear-gradient(to left,#08080f,transparent)", pointerEvents: "none" }} />
        <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: 60, height: "100%", background: "linear-gradient(to right,#08080f,transparent)", pointerEvents: "none" }} />
      </div>

      {/* Dot indicators */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 28 }}>
        {affiliateModels.map((_, i) => (
          <div key={i} onClick={() => scrollToIdx(i)} style={{ width: i === activeIdx ? 22 : 6, height: 6, borderRadius: 3, background: i === activeIdx ? "linear-gradient(90deg,#e91e8c,#9c27b0)" : "rgba(255,255,255,.18)", transition: "width .3s,background .3s", cursor: "pointer" }} />
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   4. BANNER — live strip
   ═══════════════════════════════════════════════════════ */
function LiveBanner() {
  return (
    <section style={{ background: "linear-gradient(135deg,rgba(255,59,92,.1) 0%,rgba(156,39,176,.1) 100%)", borderTop: "1px solid rgba(255,255,255,.06)", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "20px clamp(20px,5vw,56px)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div className="xh-dot" style={{ width: 10, height: 10 }} />
          <span style={{ color: "#ff6b80", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", whiteSpace: "nowrap" }}>En vivo ahora</span>
        </div>
        <div style={{ width: 1, height: 28, background: "rgba(255,255,255,.08)", flexShrink: 0 }} />
        <div className="xh-tr" style={{ display: "flex", gap: 8, overflow: "hidden", flexGrow: 1, minWidth: 0 }}>
          {liveModels.map(m => (
            <a key={m.id} href={`/model/${m.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 20, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", textDecoration: "none", flexShrink: 0, transition: "background .2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(233,30,140,.12)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.05)"}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff3b5c", flexShrink: 0 }} />
              <span style={{ color: "#fff", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{m.name}</span>
              <span style={{ color: "rgba(255,255,255,.4)", fontSize: 11 }}>{(m.viewers/1000).toFixed(1)}k</span>
            </a>
          ))}
        </div>
        <a href="#en-vivo" className="xh-bs" style={{ flexShrink: 0 }}>Ver todas →</a>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   5. GALLERY — CSS columns masonry
   ═══════════════════════════════════════════════════════ */
function GalleryItem({ src, modelName, modelSlug }) {
  const [err, setErr] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="xh-gi" onClick={() => navigate(`/model/${modelSlug}`)}>
      {!err
        ? <img src={src} alt={modelName} onError={() => setErr(true)} style={{ width: "100%", display: "block" }} />
        : <div className={fb(modelName)} style={{ width: "100%", paddingBottom: "130%", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 48, fontWeight: 900, opacity: .08, color: "#fff" }}>{initials(modelName)}</span>
            </div>
          </div>
      }
      <div className="xh-gio">
        <p style={{ color: "#fff", fontWeight: 800, fontSize: 14, margin: "0 0 8px" }}>{modelName}</p>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", borderRadius: 6, padding: "5px 12px", color: "#fff", fontSize: 12, fontWeight: 600 }}>Ver landing →</span>
      </div>
    </div>
  );
}

function Gallery() {
  const images = React.useMemo(() => {
    const items = [];
    affiliateModels.forEach(m => {
      if (m.heroImage) items.push({ src: m.heroImage, modelName: m.name, modelSlug: m.slug });
      m.galleryImages.forEach(src => items.push({ src, modelName: m.name, modelSlug: m.slug }));
    });
    const out = [], byM = affiliateModels.map(m => items.filter(i => i.modelSlug === m.slug));
    let r = 0;
    while (out.length < items.length && r < 20) { byM.forEach(a => { if (a[r]) out.push(a[r]); }); r++; }
    return out.slice(0, 18);
  }, []);

  return (
    <section id="galeria" style={{ background: "#08080f", padding: "80px clamp(20px,5vw,56px) 88px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 44 }}>
          <p style={{ color: "#e91e8c", fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", margin: "0 0 9px" }}>✦ Galería editorial</p>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 900, letterSpacing: "-.03em", margin: 0, lineHeight: 1.08 }}>
              Las más <span style={G_TEXT}>comentadas</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,.38)", fontSize: 13, margin: 0 }}>Click para ver el perfil completo</p>
          </div>
        </div>
        <div className="xh-masonry" style={{ columns: "4", columnGap: "12px" }}>
          {images.map((item, i) => <GalleryItem key={`${item.modelSlug}-${i}`} {...item} />)}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   6. LIVE NOW
   ═══════════════════════════════════════════════════════ */
function LiveCard({ model }) {
  const navigate = useNavigate();
  return (
    <div className="xh-mc" onClick={() => navigate(`/model/${model.slug}`)}
      style={{ flexShrink: 0, width: "clamp(230px,21vw,310px)", borderRadius: 20, overflow: "hidden", position: "relative", border: "1px solid rgba(255,59,92,.2)", boxShadow: "0 4px 24px rgba(0,0,0,.4)", cursor: "pointer" }}>
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        <Img src={model.image} name={model.name} style={{ position: "absolute", inset: 0 }} imgStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,.88) 0%,transparent 55%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 12, left: 12 }}>{LIVE_BADGE}</div>
        <div style={{ position: "absolute", top: 12, right: 12, display: "flex", alignItems: "center", gap: 4, background: "rgba(0,0,0,.6)", backdropFilter: "blur(6px)", borderRadius: 5, padding: "3px 8px" }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="rgba(255,255,255,.75)"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
          <span style={{ color: "rgba(255,255,255,.8)", fontSize: 10, fontWeight: 700 }}>{model.viewers >= 1000 ? `${(model.viewers/1000).toFixed(1)}k` : model.viewers}</span>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 16px 16px" }}>
          <p style={{ color: "#fff", fontWeight: 800, fontSize: 16, margin: "0 0 4px" }}>{model.name}</p>
          <p style={{ color: "rgba(255,255,255,.5)", fontSize: 11, margin: "0 0 12px", lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{model.tagline}</p>
          <button className="xh-bs" style={{ width: "100%", justifyContent: "center" }}
            onClick={e => { e.stopPropagation(); navigate(`/model/${model.slug}`); }}>Entrar al show</button>
        </div>
      </div>
    </div>
  );
}

function LiveNow() {
  const online = affiliateModels.filter(m => !m.isLive);
  const navigate = useNavigate();
  return (
    <section id="en-vivo" style={{ background: "#08080f", padding: "80px 0 88px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,5vw,56px)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,59,92,.1)", border: "1px solid rgba(255,59,92,.25)", borderRadius: 6, padding: "5px 12px", marginBottom: 10 }}>
              <div className="xh-dot" />
              <span style={{ color: "#ff6b80", fontSize: 11, fontWeight: 700, letterSpacing: ".1em" }}>{liveModels.length} TRANSMISIONES ACTIVAS</span>
            </div>
            <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 900, letterSpacing: "-.03em", margin: 0, lineHeight: 1.08 }}>
              En vivo <span style={{ background: "linear-gradient(135deg,#ff3b5c,#e91e8c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>ahora mismo</span>
            </h2>
          </div>
          <a href="#modelos" className="xh-bg">Ver todas →</a>
        </div>
        <div className="xh-tr" style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 8 }}>
          {liveModels.map(m => <LiveCard key={m.id} model={m} />)}
        </div>
        {online.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <p style={{ color: "rgba(255,255,255,.35)", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", margin: "0 0 12px" }}>También disponibles</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {online.map(m => (
                <div key={m.id} onClick={() => navigate(`/model/${m.slug}`)}
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px", borderRadius: 40, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", cursor: "pointer", flexShrink: 0, transition: "background .2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(233,30,140,.08)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.04)"}>
                  <Img src={m.image} name={m.name} style={{ width: 30, height: 30, borderRadius: "50%", overflow: "hidden", flexShrink: 0, position: "relative" }} imgStyle={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>{m.name}</span>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00c896" }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   7. PROMO BANNER — full width
   ═══════════════════════════════════════════════════════ */
function PromoBanner() {
  return (
    <section style={{ padding: "0 clamp(20px,5vw,56px) 80px", background: "#08080f" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ borderRadius: 24, overflow: "hidden", position: "relative", padding: "clamp(40px,6vw,64px) clamp(28px,5vw,56px)", background: "linear-gradient(135deg,rgba(233,30,140,.14) 0%,rgba(156,39,176,.14) 50%,rgba(63,39,176,.14) 100%)", border: "1px solid rgba(233,30,140,.2)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
          <div aria-hidden="true" style={{ position: "absolute", right: -60, top: -60, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle,rgba(156,39,176,.14) 0%,transparent 65%)", filter: "blur(40px)", pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 540 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,215,0,.1)", border: "1px solid rgba(255,215,0,.25)", borderRadius: 5, padding: "4px 10px", marginBottom: 16 }}>
              <span style={{ fontSize: 11 }}>⭐</span>
              <span style={{ color: "#ffe082", fontSize: 11, fontWeight: 700, letterSpacing: ".1em" }}>ACCESO PREMIUM</span>
            </div>
            <h3 style={{ color: "#fff", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 900, margin: "0 0 12px", letterSpacing: "-.03em", lineHeight: 1.15 }}>
              Experiencias exclusivas<br /><span style={G_TEXT}>sin límites</span>
            </h3>
            <p style={{ color: "rgba(255,255,255,.5)", fontSize: 15, margin: 0, lineHeight: 1.6 }}>Accede a shows privados, contenido exclusivo y transmisiones en tiempo real.</p>
          </div>
          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
            <a href="#modelos" className="xh-bp" style={{ fontSize: 16, padding: "16px 36px" }}>Explorar ahora</a>
            <p style={{ color: "rgba(255,255,255,.3)", fontSize: 11, margin: 0, textAlign: "center", width: "100%" }}>Nuevas apariciones cada semana</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   8. EDITORIAL
   ═══════════════════════════════════════════════════════ */
const ED_CARDS = [
  { id:"ranking", icon:"🏆", tag:"Semanal", tagStyle:{ background:"rgba(255,180,0,.1)", color:"#ffd54f", border:"1px solid rgba(255,180,0,.25)" }, accent:"linear-gradient(90deg,#FFD700,#FF8C00)", title:"Las 10 más vistas de la semana", desc:"Las transmisiones que acumularon más audiencia esta semana.", modelIdxs:[0,3,7] },
  { id:"nuevas",   icon:"✨", tag:"Nuevo",   tagStyle:{ background:"rgba(233,30,140,.1)",  color:"#f48fb1", border:"1px solid rgba(233,30,140,.25)" }, accent:"linear-gradient(90deg,#e91e8c,#9c27b0)", title:"Nuevas apariciones del mes", desc:"Perfiles frescos con estilos únicos que están marcando tendencia.", modelIdxs:[2,6] },
  { id:"top",      icon:"🔥", tag:"Top",     tagStyle:{ background:"rgba(255,59,92,.1)",   color:"#ff8a80", border:"1px solid rgba(255,59,92,.25)" },  accent:"linear-gradient(90deg,#ff3b5c,#ff8f00)", title:"Las más vistas de todos los tiempos", desc:"Perfiles históricos con millones de visitas acumuladas.", modelIdxs:[0,3,4,7] },
];

function Editorial() {
  const navigate = useNavigate();
  return (
    <section id="editorial" style={{ background: "#08080f", padding: "80px clamp(20px,5vw,56px) 88px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
          <p style={{ color: "#e91e8c", fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", margin: "0 0 9px" }}>✦ Editorial</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 900, letterSpacing: "-.03em", margin: 0, lineHeight: 1.08 }}>
            Tendencias y <span style={G_TEXT}>rankings</span>
          </h2>
        </div>
        <div className="xh-ed-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {ED_CARDS.map(card => (
            <div key={card.id} className="xh-ec"
              onClick={() => navigate("#modelos")}
              style={{ borderRadius: 20, overflow: "hidden", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 8px 32px rgba(0,0,0,.25)", display: "flex", flexDirection: "column" }}>
              <div style={{ height: 6, background: card.accent }} />
              <div style={{ padding: "22px 22px 26px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <span className="xh-tag" style={card.tagStyle}>{card.tag}</span>
                  <span style={{ fontSize: 22 }}>{card.icon}</span>
                </div>
                <h3 style={{ color: "#fff", fontSize: 17, fontWeight: 800, margin: "0 0 9px", lineHeight: 1.25, letterSpacing: "-.02em" }}>{card.title}</h3>
                <p style={{ color: "rgba(255,255,255,.45)", fontSize: 13, margin: "0 0 18px", lineHeight: 1.6 }}>{card.desc}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.07)" }}>
                  <div style={{ display: "flex" }}>
                    {card.modelIdxs.map((mi, ii) => {
                      const m = affiliateModels[mi];
                      return m ? (
                        <Img key={m.id} src={m.image} name={m.name}
                          style={{ width: 28, height: 28, borderRadius: "50%", overflow: "hidden", border: "2px solid #08080f", marginLeft: ii === 0 ? 0 : -8, position: "relative", zIndex: card.modelIdxs.length - ii }}
                          imgStyle={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : null;
                    })}
                  </div>
                  <span style={{ color: "#e91e8c", fontSize: 12, fontWeight: 700 }}>Ver ranking →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   9. FOOTER 18+
   ═══════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: "#050508", borderTop: "1px solid rgba(255,255,255,.07)", padding: "48px clamp(20px,5vw,56px) 32px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="xh-footer-row" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 32, marginBottom: 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,.06)" }}>
          <div>
            <span style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-.04em", ...G_TEXT, display: "block", marginBottom: 10 }}>XSTREAM</span>
            <p style={{ color: "rgba(255,255,255,.3)", fontSize: 12, margin: 0, maxWidth: 240, lineHeight: 1.65 }}>Plataforma de entretenimiento adulto premium. Contenido exclusivo y transmisiones en vivo.</p>
          </div>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <p style={{ color: "rgba(255,255,255,.55)", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", margin: "0 0 12px" }}>Plataforma</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[["#modelos","Modelos"],["#en-vivo","En vivo"],["#galeria","Galería"],["#editorial","Ranking"]].map(([h,l]) =>
                  <a key={h} href={h} style={{ color: "rgba(255,255,255,.38)", fontSize: 13, textDecoration: "none", transition: "color .2s" }}
                    onMouseEnter={e => e.target.style.color = "rgba(255,255,255,.75)"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.38)"}>{l}</a>
                )}
              </div>
            </div>
            <div>
              <p style={{ color: "rgba(255,255,255,.55)", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", margin: "0 0 12px" }}>Legal</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[["/privacy","Privacidad"],["/terms","Términos"],["/refunds","Políticas"]].map(([h,l]) =>
                  <Link key={h} to={h} style={{ color: "rgba(255,255,255,.38)", fontSize: 13, textDecoration: "none" }}>{l}</Link>
                )}
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 8, background: "rgba(233,30,140,.12)", border: "1px solid rgba(233,30,140,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#e91e8c", fontSize: 10, fontWeight: 900 }}>18+</span>
            </div>
            <p style={{ color: "rgba(255,255,255,.25)", fontSize: 11, margin: 0, maxWidth: 480, lineHeight: 1.55 }}>Contenido para mayores de 18 años. Este sitio puede contener enlaces patrocinados. Al continuar navegando aceptas nuestros términos y condiciones.</p>
          </div>
          <p style={{ color: "rgba(255,255,255,.18)", fontSize: 11, margin: 0 }}>© {new Date().getFullYear()} XSTREAM · Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <style>{STYLES}</style>
      <div style={{ background: "#08080f", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>
        <Navbar />
        <Hero />
        <Carousel />
        <LiveBanner />
        <Gallery />
        <LiveNow />
        <PromoBanner />
        <Editorial />
        <Footer />
      </div>
    </>
  );
}
