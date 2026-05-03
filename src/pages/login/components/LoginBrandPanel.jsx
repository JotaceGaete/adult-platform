import React from "react";

const G = {
  background: "linear-gradient(135deg,#e91e8c,#ce93d8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const FEATURES = [
  { icon: "🎬", label: "Transmisiones en vivo" },
  { icon: "🔒", label: "Acceso editorial privado" },
  { icon: "✦",  label: "Contenido exclusivo 24/7" },
  { icon: "📊", label: "Panel de control unificado" },
];

export default function LoginBrandPanel() {
  return (
    <aside
      className="hidden lg:flex lg:w-[min(520px,44vw)] xl:w-[min(560px,42%)] flex-col justify-between p-10 xl:p-14 min-h-screen"
      style={{ background: "linear-gradient(160deg,#0e0914 0%,#160a28 55%,#0a0a1a 100%)", position: "relative", overflow: "hidden" }}
    >
      {/* Background decorations */}
      <div aria-hidden="true" style={{ position: "absolute", top: -60, right: -60, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(233,30,140,.12) 0%,transparent 65%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: -40, left: -40, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,rgba(156,39,176,.1) 0%,transparent 65%)", filter: "blur(40px)", pointerEvents: "none" }} />

      {/* Logo */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <span style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-.04em", display: "block", ...G }}>
          XSTREAM
        </span>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 0", position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,59,92,.1)", border: "1px solid rgba(255,59,92,.28)", borderRadius: 5, padding: "4px 12px", marginBottom: 20, width: "fit-content" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff3b5c", animation: "pulse 1.5s ease-in-out infinite" }} />
          <span style={{ color: "#ff6b80", fontSize: 11, fontWeight: 700, letterSpacing: ".1em" }}>PANEL EDITORIAL</span>
        </div>

        <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem,2.8vw,2.2rem)", fontWeight: 900, letterSpacing: "-.03em", lineHeight: 1.15, margin: "0 0 14px" }}>
          Acceso interno<br />
          <span style={G}>privado</span>
        </h2>

        <p style={{ color: "rgba(255,255,255,.5)", fontSize: 14, lineHeight: 1.65, margin: "0 0 36px", maxWidth: 340 }}>
          Área restringida para editores y administradores autorizados. Gestión de contenido y modelos.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FEATURES.map(({ icon, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
                {icon}
              </div>
              <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13, fontWeight: 500 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: "relative", zIndex: 1, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(233,30,140,.1)", border: "1px solid rgba(233,30,140,.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ color: "#e91e8c", fontSize: 10, fontWeight: 900, letterSpacing: "-.02em" }}>18+</span>
        </div>
        <p style={{ color: "rgba(255,255,255,.28)", fontSize: 11, margin: 0, lineHeight: 1.5 }}>
          Contenido exclusivo para adultos.<br />Acceso restringido por credenciales.
        </p>
      </div>
    </aside>
  );
}
