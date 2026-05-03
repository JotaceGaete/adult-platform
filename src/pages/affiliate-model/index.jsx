import React from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "components/AppIcon";
import {
  affiliateFallbackImage,
  affiliateModels,
  getAffiliateModelBySlug,
} from "../../data/affiliateModels";
import { trackAffiliateClick } from "../../services/affiliateTrackingService";

function SafeImage({ src, alt, className }) {
  const [imageSrc, setImageSrc] = React.useState(src || affiliateFallbackImage);

  React.useEffect(() => {
    setImageSrc(src || affiliateFallbackImage);
  }, [src]);

  return (
    <img
      alt={alt}
      className={className}
      onError={() => setImageSrc(affiliateFallbackImage)}
      src={imageSrc || affiliateFallbackImage}
    />
  );
}

function AffiliateAnchor({ affiliateUrl, children, className, modelSlug, placement }) {
  const handleClick = (event) => {
    event.preventDefault();
    trackAffiliateClick({ modelSlug, placement, affiliateUrl });
  };

  return (
    <a
      className={className}
      href={affiliateUrl}
      onClick={handleClick}
      rel="nofollow sponsored noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

export default function AffiliateModelPage() {
  const { slug } = useParams();
  const model = getAffiliateModelBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = React.useState(null);

  React.useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  if (!model) {
    return (
      <div className="min-h-screen bg-[#050816] px-6 py-12 text-white">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-200">Modelo no encontrada</p>
          <h1 className="mt-4 text-4xl font-semibold">Esta landing no esta disponible.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Revisa otra seleccion editorial mientras seguimos curando nuevas entradas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950" to="/">
              Volver a home
            </Link>
            {affiliateModels.slice(0, 3).map((entry) => (
              <Link
                key={entry.slug}
                className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
                to={`/model/${entry.slug}`}
              >
                Ver {entry.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const statusCopy = model.status === "online" ? "En vivo ahora" : "Offline ahora";
  const heroCopy =
    model.status === "online"
      ? `${model.name.split(" ")[0]} esta conectada ahora. Si te gusta su estilo, entra antes de que termine.`
      : `${model.name.split(" ")[0]} suele volver pronto. Mira su galeria y entra apenas reaparezca en vivo.`;

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.18),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(34,211,238,0.16),transparent_26%),linear-gradient(180deg,rgba(7,11,23,0.18),#050816_78%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-8 md:pb-20 lg:px-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link className="text-xs uppercase tracking-[0.35em] text-rose-200 transition hover:text-white" to="/">
              Adult Platform Editorial
            </Link>
            <Link className="text-sm text-slate-300 transition hover:text-white" to="/">
              Modelos destacadas
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
              <SafeImage alt={model.name} className="h-[440px] w-full object-cover md:h-[560px]" src={model.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.05),rgba(5,8,22,0.2)_35%,rgba(5,8,22,0.88)_100%)]" />
            </div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-emerald-200">
                <span className={`h-2 w-2 rounded-full ${model.status === "online" ? "bg-emerald-300" : "bg-slate-400"}`} />
                {statusCopy}
              </div>
              {model.ageLabel ? (
                <p className="mt-5 text-xs uppercase tracking-[0.24em] text-slate-400">Solo adultos {model.ageLabel}</p>
              ) : null}
              <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">{model.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">{model.tagline}</p>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">{heroCopy}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <AffiliateAnchor
                  affiliateUrl={model.affiliateUrl}
                  className="rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-400"
                  modelSlug={model.slug}
                  placement="hero_cta"
                >
                  Verla en vivo
                </AffiliateAnchor>
                <Link
                  className="rounded-full border border-cyan-300/30 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
                  to={`/model/${model.slug}/vault`}
                >
                  Ver vault privado
                </Link>
                <a className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5" href="#gallery">
                  Ver galeria
                </a>
              </div>
              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
                <p className="text-sm leading-7 text-slate-300">{model.bio}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 lg:px-10" id="gallery">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Galeria publica</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Una progresion cuidada, sugerente y editorial.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Seleccion publica en clave premium. Nada explicito aqui: solo atmosfera, textura y ritmo visual.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {model.galleryImages.map((image, index) => (
            <button
              key={`${model.slug}-gallery-${index}`}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] text-left ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              onClick={() => setLightboxIndex(index)}
              type="button"
            >
              <SafeImage
                alt={`${model.name} galeria ${index + 1}`}
                className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] ${index === 0 ? "h-[420px] md:h-full" : "h-[260px]"}`}
                src={image}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.04),rgba(5,8,22,0.72)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4">
                <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/85">
                  Escena {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-slate-200">Abrir</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(244,114,182,0.14),rgba(15,23,42,0.94),rgba(2,6,23,1))] p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-rose-200">Hay algo mas que no se muestra aqui...</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Si quieres continuar, entra a verla en vivo.</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                La parte mas sugerente no se publica en esta app. El acceso continua fuera del sitio, en su enlace afiliado.
              </p>
              <AffiliateAnchor
                affiliateUrl={model.affiliateUrl}
                className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-100"
                modelSlug={model.slug}
                placement="gallery_locked_cta"
              >
                Entrar ahora
              </AffiliateAnchor>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {model.hotPreviewImages.map((image, index) => (
                <div key={`${model.slug}-locked-${index}`} className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40">
                  <SafeImage alt={`${model.name} preview bloqueado ${index + 1}`} className="h-[260px] w-full scale-110 object-cover blur-xl" src={image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.15),rgba(5,8,22,0.92)_100%)]" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-sm">
                    <p className="text-xs uppercase tracking-[0.22em] text-rose-200">Vista restringida</p>
                    <p className="mt-2 text-sm text-slate-200">Continua fuera del sitio</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Recomendacion editorial</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Si te gusta {model.name.split(" ")[0]}, tambien podrias ver a...
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {model.similarModels.map((similar) => (
            <article key={similar.slug} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04]">
              <Link className="block" to={`/model/${similar.slug}`}>
                <SafeImage alt={similar.name} className="h-[280px] w-full object-cover" src={similar.image} />
              </Link>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-semibold">{similar.name}</h3>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-emerald-200">
                    {similar.status === "online" ? "En vivo" : "Offline"}
                  </span>
                </div>
                <div className="mt-5 flex gap-3">
                  <Link className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5" to={`/model/${similar.slug}`}>
                    Ver perfil
                  </Link>
                  <AffiliateAnchor
                    affiliateUrl={similar.affiliateUrl}
                    className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
                    modelSlug={similar.slug}
                    placement="similar_model_cta"
                  >
                    Ver ahora
                  </AffiliateAnchor>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Editorial afiliada</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Contenido para mayores de 18 anos. Este sitio puede contener enlaces patrocinados.
            </p>
          </div>
          <AffiliateAnchor
            affiliateUrl={model.affiliateUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-100"
            modelSlug={model.slug}
            placement="footer_cta"
          >
            <span>Entrar al enlace externo</span>
            <Icon name="ArrowUpRight" size={16} />
          </AffiliateAnchor>
        </div>
      </footer>

      {lightboxIndex !== null ? (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 px-4 py-6" onClick={() => setLightboxIndex(null)}>
          <div
            aria-modal="true"
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#09101f]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Cerrar galeria"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
              onClick={() => setLightboxIndex(null)}
              type="button"
            >
              <Icon name="X" size={18} />
            </button>
            <SafeImage
              alt={`${model.name} imagen ${lightboxIndex + 1}`}
              className="max-h-[82vh] w-full object-contain"
              src={model.galleryImages[lightboxIndex]}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
