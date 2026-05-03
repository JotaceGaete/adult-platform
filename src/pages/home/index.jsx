import React from "react";
import { Link } from "react-router-dom";
import CreatorCarousel from "../../components/CreatorCarousel";
import { featuredAffiliateModels } from "../../data/affiliateModels";

const editorialHighlights = [
  {
    title: "Hero protagonista",
    description: "Cada landing abre con una imagen fuerte, mensaje breve y CTA directo al destino afiliado.",
  },
  {
    title: "Galeria en progresion",
    description: "La narrativa visual escala de forma editorial hasta un bloque restringido con blur elegante.",
  },
  {
    title: "Salida externa clara",
    description: "Toda la conversion se empuja hacia enlaces patrocinados sin exponer contenido explicito en la app.",
  },
];

const firstModel = featuredAffiliateModels[0];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.26),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(45,212,191,0.18),transparent_24%),linear-gradient(180deg,#081122_0%,#050816_60%,#02030a_100%)]" />
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-8 md:px-8 lg:px-10 lg:pb-24 lg:pt-12">
          <header className="flex items-center justify-between gap-4">
            <Link className="text-xs uppercase tracking-[0.36em] text-rose-200" to="/">
              Adult Platform Editorial
            </Link>
            <div className="flex items-center gap-3">
              <Link className="text-sm text-slate-300 transition hover:text-white" to="/login">
                Acceso interno
              </Link>
              <Link className="rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:bg-white/5" to={`/model/${firstModel.slug}`}>
                Ver portada
              </Link>
            </div>
          </header>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Sitio afiliado premium</p>
              <h1 className="mt-5 text-5xl font-semibold leading-tight text-white md:text-6xl">
                Modelos destacadas con narrativa editorial y salida afiliada.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Este frente publico ya no se presenta como plataforma UGC. Ahora funciona como vitrina curada: previews elegantes, progresion visual y CTA externos claros.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link className="rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-400" to={`/model/${firstModel.slug}`}>
                  Explorar modelos
                </Link>
                <a className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/5" href="#destacadas">
                  Ver destacadas
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/30 backdrop-blur">
              <img
                alt={firstModel.name}
                className="h-[420px] w-full rounded-[1.5rem] object-cover"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/demo/luna.svg";
                }}
                src={firstModel.heroImage}
              />
              <div className="grid gap-3 px-2 pb-2 pt-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-3xl font-semibold text-white">4</p>
                  <p className="mt-2 text-sm text-slate-400">Landings mock listas para iterar.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-3xl font-semibold text-white">Blur</p>
                  <p className="mt-2 text-sm text-slate-400">Escalado visual antes del CTA de salida.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-3xl font-semibold text-white">100%</p>
                  <p className="mt-2 text-sm text-slate-400">Sin subida de usuarios en la capa publica.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 lg:px-10" id="destacadas">
        <CreatorCarousel
          items={featuredAffiliateModels.map((model) => ({
            name: model.name,
            slug: model.slug,
            description: model.tagline,
            image: model.heroImage,
            status: model.status,
          }))}
        />
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Direccion editorial</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {editorialHighlights.map((item, index) => (
              <article key={item.title} className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/20 text-sm font-semibold text-rose-200">
                  0{index + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(244,114,182,0.16),rgba(34,211,238,0.08),rgba(255,255,255,0.04))] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.24em] text-rose-200">Navegacion publica limpia</p>
          <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
            La home ya habla como medio curado, no como plataforma para creadores.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200/85">
            Quitamos el tono UGC del frente publico y enfocamos cada visita en descubrir una modelo, explorar su galeria y continuar fuera del sitio.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-100" to={`/model/${firstModel.slug}`}>
              Abrir demo principal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
