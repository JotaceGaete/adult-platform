import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { affiliateFallbackImage } from "../data/affiliateModels";

export default function CreatorCarousel({ items = [], autoplayMs = 4800 }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || items.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [autoplayMs, items.length]);

  useEffect(() => {
    if (activeIndex >= items.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, items.length]);

  if (!items.length) {
    return null;
  }

  const activeItem = items[activeIndex] || items[0];

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.15),transparent_30%),linear-gradient(180deg,rgba(8,15,29,0.96),rgba(2,6,23,1))] p-6 md:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-rose-200">Modelos destacadas</p>
          <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
            Una portada editorial con acceso directo a cada landing.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Curamos perfiles con estetica premium, narrativa visual y una llamada clara hacia su destino afiliado.
          </p>

          <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
            <img
              alt={activeItem.name}
              className="h-[420px] w-full object-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = affiliateFallbackImage;
              }}
              src={activeItem.image || affiliateFallbackImage}
            />
            <div className="border-t border-white/10 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-emerald-200">
                  {activeItem.status === "online" ? "En vivo" : "Offline"}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Preview editorial</span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold text-white">{activeItem.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{activeItem.description}</p>
              <Link
                className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-rose-100"
                to={`/model/${activeItem.slug}`}
              >
                Ver ahora
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => (
            <Link
              key={item.slug}
              className={`group overflow-hidden rounded-[1.75rem] border p-3 transition ${
                index === activeIndex
                  ? "border-white/20 bg-white/[0.06]"
                  : "border-white/10 bg-white/[0.03] hover:bg-white/[0.05]"
              }`}
              to={`/model/${item.slug}`}
            >
              <div className="relative overflow-hidden rounded-[1.25rem]">
                <img
                  alt={item.name}
                  className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = affiliateFallbackImage;
                  }}
                  src={item.image || affiliateFallbackImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.08),rgba(5,8,22,0.84)_100%)]" />
                <div className="absolute left-3 top-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-emerald-200">
                  {item.status === "online" ? "En vivo" : "Offline"}
                </div>
              </div>
              <div className="px-1 pb-1 pt-4">
                <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-rose-200">Ver ahora</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
