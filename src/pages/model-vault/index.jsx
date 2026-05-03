import React from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "components/AppIcon";
import { affiliateFallbackImage, getAffiliateModelBySlug } from "../../data/affiliateModels";
import { trackAffiliateClick } from "../../services/affiliateTrackingService";

const VAULT_KEY_PREFIX = "vault_unlocked_";
const VAULT_TS_PREFIX = "vault_unlocked_at_";

function getVaultUnlocked(slug) {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(`${VAULT_KEY_PREFIX}${slug}`) === "true";
}

function setVaultUnlocked(slug) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(`${VAULT_KEY_PREFIX}${slug}`, "true");
  window.localStorage.setItem(`${VAULT_TS_PREFIX}${slug}`, new Date().toISOString());
  // TODO: expire unlock state after 24h.
}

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

function MediaCard({ item, blurred = false, locked = false, onClick }) {
  return (
    <button
      className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] text-left"
      onClick={onClick}
      type="button"
    >
      {item.type === "video" ? (
        <video
          className={`h-[320px] w-full object-cover ${blurred ? "scale-110 blur-xl" : ""}`}
          controls={!blurred}
          muted
          playsInline
          src={item.src}
        />
      ) : (
        <SafeImage
          alt={item.title}
          className={`h-[320px] w-full object-cover transition duration-500 ${blurred ? "scale-110 blur-xl" : "group-hover:scale-[1.03]"}`}
          src={item.src}
        />
      )}

      <div className={`absolute inset-0 ${blurred ? "bg-black/50" : "bg-[linear-gradient(180deg,rgba(5,8,22,0.05),rgba(5,8,22,0.76)_100%)]"}`} />

      {locked ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/45">
            <Icon name="Lock" size={18} color="#FFFFFF" />
          </div>
          <p className="text-sm font-semibold text-white">Contenido bloqueado</p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-slate-200">
            Desbloquea este vault realizando una acción
          </p>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-sm font-medium text-white">{item.title}</p>
        </div>
      )}
    </button>
  );
}

export default function ModelVaultPage() {
  const { slug } = useParams();
  const model = getAffiliateModelBySlug(slug);
  const [isUnlocked, setIsUnlocked] = React.useState(() => getVaultUnlocked(slug));
  const [unlockPromptOpen, setUnlockPromptOpen] = React.useState(false);
  const [lightboxMedia, setLightboxMedia] = React.useState(null);

  React.useEffect(() => {
    setIsUnlocked(getVaultUnlocked(slug));
  }, [slug]);

  React.useEffect(() => {
    if (!lightboxMedia) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxMedia(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxMedia]);

  if (!model) {
    return (
      <div className="min-h-screen bg-[#050816] px-6 py-12 text-white">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <h1 className="text-4xl font-semibold">Vault no disponible</h1>
          <p className="mt-4 text-sm text-slate-300">No encontramos el vault solicitado.</p>
          <Link className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950" to="/">
            Volver a home
          </Link>
        </div>
      </div>
    );
  }

  const unlockAction = model.vault?.unlockAction || {
    label: "Entrar a verla en vivo",
    affiliateUrl: model.affiliateUrl,
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link className="text-xs uppercase tracking-[0.32em] text-rose-200 transition hover:text-white" to={`/model/${model.slug}`}>
                Volver a la landing
              </Link>
              <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{model.vault?.introTitle || `Vault privado de ${model.name}`}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                {model.vault?.introText}
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-5 py-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Estado</p>
              <p className="mt-2 text-lg font-semibold text-white">{isUnlocked ? "Vault desbloqueado" : "Vault bloqueado"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Contenido libre</p>
            <h2 className="mt-3 text-3xl font-semibold">Una vista abierta del vault.</h2>
          </div>
        </div>

        <div className="mt-8 columns-1 gap-4 md:columns-2 xl:columns-3 [&>*]:mb-4">
          {(model.vault?.freeMedia || []).map((item, index) => (
            <div key={`${model.slug}-free-${index}`} className="break-inside-avoid">
              <MediaCard
                item={item}
                onClick={() => {
                  if (item.type === "image") {
                    setLightboxMedia(item);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(244,114,182,0.14),rgba(15,23,42,0.94),rgba(2,6,23,1))] p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-rose-200">Sección bloqueada</p>
              <h2 className="mt-3 text-3xl font-semibold">El resto se libera después de la acción afiliada.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                Desbloquea este vault realizando una acción y vuelve aquí para confirmar.
              </p>
            </div>
            {!isUnlocked ? (
              <button
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-100"
                onClick={() => {
                  trackAffiliateClick({
                    modelSlug: model.slug,
                    placement: "vault_unlock",
                    affiliateUrl: unlockAction.affiliateUrl,
                  });
                  setUnlockPromptOpen(true);
                }}
                type="button"
              >
                Desbloquear ahora
              </button>
            ) : null}
          </div>

          <div className="mt-8 columns-1 gap-4 md:columns-2 xl:columns-3 [&>*]:mb-4">
            {(model.vault?.lockedMedia || []).map((item, index) => (
              <div key={`${model.slug}-locked-${index}`} className="break-inside-avoid">
                <MediaCard
                  blurred={!isUnlocked}
                  item={item}
                  locked={!isUnlocked}
                  onClick={() => {
                    if (isUnlocked && item.type === "image") {
                      setLightboxMedia(item);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm leading-7 text-slate-400 md:px-8 lg:px-10">
          Contenido para mayores de 18 años. Este sitio puede contener enlaces patrocinados.
        </div>
      </footer>

      {unlockPromptOpen ? (
        <div className="fixed inset-0 z-[220] flex items-center justify-center bg-black/80 px-4 py-6" onClick={() => setUnlockPromptOpen(false)}>
          <div
            aria-modal="true"
            className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#0a1223] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <h3 className="text-2xl font-semibold text-white">Cuando termines, vuelve aquí y confirma</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              El enlace ya se abrió en una nueva pestaña. Cuando completes la acción, vuelve a este vault para habilitar el contenido.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
                onClick={() => {
                  setVaultUnlocked(model.slug);
                  setIsUnlocked(true);
                  setUnlockPromptOpen(false);
                }}
                type="button"
              >
                Ya hice la acción
              </button>
              <button
                className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white"
                onClick={() => setUnlockPromptOpen(false)}
                type="button"
              >
                Volver después
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {lightboxMedia ? (
        <div className="fixed inset-0 z-[230] flex items-center justify-center bg-black/90 px-4 py-6" onClick={() => setLightboxMedia(null)}>
          <div
            aria-modal="true"
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#09101f]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Cerrar media"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
              onClick={() => setLightboxMedia(null)}
              type="button"
            >
              <Icon name="X" size={18} />
            </button>
            {lightboxMedia.type === "video" ? (
              <video className="max-h-[82vh] w-full object-contain" controls muted playsInline src={lightboxMedia.src} />
            ) : (
              <SafeImage alt={lightboxMedia.title} className="max-h-[82vh] w-full object-contain" src={lightboxMedia.src} />
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
