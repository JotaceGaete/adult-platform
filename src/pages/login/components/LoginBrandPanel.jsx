import React from "react";

const DEMO_IMAGE_SRC = "/demo-dashboard.png";

export default function LoginBrandPanel() {
  return (
    <aside
      className="hidden lg:flex lg:w-[min(520px,44vw)] xl:w-[min(560px,42%)] flex-col justify-between p-10 xl:p-14 min-h-screen"
      style={{ background: "linear-gradient(155deg, #4c1d95 0%, #7c3aed 42%, #ec4899 100%)" }}
      aria-hidden={false}
    >
      <div className="flex flex-col flex-1 min-h-0">
        <div className="mb-10 xl:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.36em] text-white/70">XSTREAM</p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] text-white">adult-platform</h1>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fuchsia-100/90 mb-3" style={{ fontFamily: "var(--font-caption)" }}>
          Affiliate CMS
        </p>
        <h2 className="text-2xl xl:text-3xl font-bold text-white mb-3 leading-tight" style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}>
          Gestiona landings, vaults y modelos afiliadas desde un panel privado
        </h2>

        <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/20 bg-white/5 mt-2 mb-8 min-h-[220px] max-h-[min(42vh,380px)]">
          <img
            src={DEMO_IMAGE_SRC}
            alt="Vista del panel interno: modelos, landings y biblioteca visual"
            className="w-full h-full min-h-[220px] max-h-[min(42vh,380px)] object-cover object-top"
            onError={(e) => {
              e.target.style.display = "none";
              const fallback = e.target.parentElement?.querySelector(".demo-fallback");
              if (fallback) {
                fallback.classList.remove("hidden");
                fallback.style.display = "flex";
              }
            }}
          />
          <div className="demo-fallback hidden absolute inset-0 flex items-center justify-center p-6" style={{ display: "none" }}>
            <p className="text-white/80 text-sm text-center" style={{ fontFamily: "var(--font-body)" }}>
              Modelos · Landing · Vault · Biblioteca visual
            </p>
          </div>
        </div>

        <blockquote className="mt-auto pt-6 border-t border-white/15" style={{ fontFamily: "var(--font-body)" }}>
          <p className="text-white/95 text-base xl:text-lg leading-relaxed font-medium">
            «Acceso restringido para administración interna del portal afiliado»
          </p>
          <footer className="mt-3 text-sm text-fuchsia-100/85">XSTREAM / adult-platform</footer>
        </blockquote>
      </div>
    </aside>
  );
}
