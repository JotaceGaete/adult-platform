import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Lock,
  Eye,
  Heart,
  Star,
  Zap,
  ExternalLink,
} from 'lucide-react';
import affiliateModels from '../../data/affiliateModels';
import { trackAffiliateClick } from '../../utils/affiliateTracking';

// ---------------------------------------------------------------------------
// Image fallback helper
// ---------------------------------------------------------------------------
function ModelImg({ src, alt = '', className = '', style }) {
  const [error, setError] = useState(false);
  if (!src || error) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-800 via-purple-950 to-gray-900 flex items-center justify-center ${className}`}
        style={style}
      >
        <Heart className="w-10 h-10 text-gray-700" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setError(true)}
    />
  );
}

// ---------------------------------------------------------------------------
// Lightbox
// ---------------------------------------------------------------------------
function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handle = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const img = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
        aria-label="Cerrar"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
        aria-label="Siguiente"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image */}
      <div
        className="relative px-16 max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <ModelImg
          src={img?.url}
          alt={`Imagen ${currentIndex + 1}`}
          className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
        />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 text-white/80 text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero section
// ---------------------------------------------------------------------------
function HeroSection({ model, onCTAClick }) {
  return (
    <section className="relative h-screen min-h-[620px] max-h-[960px] overflow-hidden">
      {/* Background */}
      <ModelImg
        src={model.heroImage}
        alt={model.name}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

      {/* Top bar branding */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="text-white/40 text-xs uppercase tracking-widest font-light">
          Contenido exclusivo
        </div>
        {model.isLive && (
          <div className="flex items-center gap-1.5 bg-red-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            En vivo ahora
          </div>
        )}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-4xl">
        {/* Badges */}
        {model.badges?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {model.badges.map((badge) => (
              <span
                key={badge}
                className="flex items-center gap-1 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-medium px-3 py-1 rounded-full border border-white/15"
              >
                <Star className="w-3 h-3 text-yellow-400" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-black text-white mb-3 leading-none tracking-tight drop-shadow-2xl">
          {model.name}
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl font-light leading-relaxed">
          {model.tagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => onCTAClick('hero_cta')}
            className="group inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-2xl text-base md:text-lg transition-all duration-200 shadow-xl shadow-red-900/60 hover:scale-105 hover:shadow-red-600/40"
          >
            <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
            Verla en vivo
          </button>
          <Link
            to={`/model/${model.slug}/vault`}
            className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-2xl text-base md:text-lg border border-white/20 hover:border-white/40 transition-all duration-200 hover:scale-105"
          >
            <Lock className="w-5 h-5" />
            Ver vault privado
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-8 hidden md:flex flex-col items-center gap-2 text-white/30">
        <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/30" />
        <span className="text-[10px] uppercase tracking-widest rotate-90 origin-center translate-y-4">scroll</span>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Carousel section
// ---------------------------------------------------------------------------
function CarouselSection({ images, onImageClick, onCTAClick }) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  const total = images?.length ?? 0;

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total < 2) return;
    if (isHovered) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(goNext, 4500);
    return () => clearInterval(intervalRef.current);
  }, [isHovered, goNext, total]);

  if (!total) return null;

  return (
    <section className="bg-black py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-purple-400 text-xs uppercase tracking-widest font-semibold mb-1">Contenido seleccionado</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Galería exclusiva</h2>
          </div>
          <button
            onClick={() => onCTAClick('carousel_cta')}
            className="hidden md:inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Ver todo en vivo
          </button>
        </div>

        {/* Carousel */}
        <div
          className="relative select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main image */}
          <div
            className="relative rounded-2xl overflow-hidden cursor-zoom-in bg-gray-900 group"
            style={{ aspectRatio: '16/7' }}
            onClick={() => onImageClick(current)}
          >
            <ModelImg
              key={current}
              src={images[current]?.url}
              alt={`Imagen ${current + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            />

            {/* Hover eye icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/20">
              <div className="bg-black/60 backdrop-blur-sm rounded-full p-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Counter badge */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
              {current + 1} / {total}
            </div>

            {/* Pause indicator */}
            {isHovered && (
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white/60 text-xs px-3 py-1.5 rounded-full">
                Pausado
              </div>
            )}
          </div>

          {/* Prev / Next */}
          {total > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg z-10"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg z-10"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1 rounded-full transition-all duration-400 ${
                  i === current
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Ir a imagen ${i + 1}`}
              />
            ))}
          </div>

          {/* Thumbnails strip */}
          <div className={`grid gap-2 mt-4 ${
            total <= 4 ? `grid-cols-${total}` : 'grid-cols-4 md:grid-cols-6'
          }`}>
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setCurrent(i)}
                className={`relative rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  i === current
                    ? 'border-white opacity-100 scale-105'
                    : 'border-transparent opacity-40 hover:opacity-80'
                }`}
                style={{ aspectRatio: '4/3' }}
                aria-label={`Miniatura ${i + 1}`}
              >
                <ModelImg
                  src={img.url}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Gallery grid — editorial masonry-feel
// ---------------------------------------------------------------------------
function GallerySection({ images, onImageClick }) {
  if (!images?.length) return null;

  // Vary aspect ratio per card for editorial feel
  const ratios = ['3/4', '4/3', '3/4', '4/3', '3/4', '4/3'];

  return (
    <section className="bg-gray-950 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <p className="text-purple-400 text-xs uppercase tracking-widest font-semibold mb-1">Selección editorial</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Momentos destacados</h2>
        <p className="text-gray-500 text-sm mb-8">Toca cualquier imagen para verla en detalle.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <GalleryCard
              key={img.id}
              img={img}
              index={i}
              ratio={ratios[i % ratios.length]}
              onClick={() => onImageClick(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryCard({ img, index, ratio, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-xl overflow-hidden cursor-zoom-in group block w-full"
      style={{ aspectRatio: ratio }}
      aria-label={`Ver imagen ${index + 1}`}
    >
      <ModelImg
        src={img.url}
        alt=""
        className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? 'scale-110' : 'scale-100'}`}
      />
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/60 flex items-end p-4 transition-opacity duration-200 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 text-white/90">
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">Ver</span>
        </div>
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Locked / vault teaser section
// ---------------------------------------------------------------------------
function LockedSection({ model, onCTAClick }) {
  return (
    <section className="relative bg-black py-20 md:py-28 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-900/40 border border-purple-700/30 mb-6">
          <Lock className="w-7 h-7 text-purple-400" />
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
          Hay algo más que no<br className="hidden md:block" /> se muestra aquí…
        </h2>

        <p className="text-lg text-gray-400 max-w-xl mx-auto mb-12 font-light leading-relaxed">
          Si quieres continuar, entra a verla en vivo o desbloquea su vault privado.
        </p>

        {/* Blurred preview images */}
        {model.hotPreviewImages?.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-12 max-w-2xl mx-auto">
            {model.hotPreviewImages.map((url, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden border border-white/5"
                style={{ aspectRatio: '3/4' }}
              >
                <ModelImg
                  src={url}
                  alt=""
                  className="w-full h-full object-cover blur-xl scale-110"
                />
                <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/15">
                    <Lock className="w-5 h-5 text-white/60" />
                  </div>
                  <span className="text-white/40 text-xs">Privado</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onCTAClick('locked_section_cta')}
            className="group inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-200 shadow-xl shadow-red-900/50 hover:scale-105"
          >
            <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Entrar ahora
          </button>
          <Link
            to={`/model/${model.slug}/vault`}
            className="inline-flex items-center justify-center gap-2.5 bg-purple-900/40 hover:bg-purple-800/50 text-white font-semibold px-10 py-4 rounded-2xl text-lg border border-purple-700/40 hover:border-purple-500/60 transition-all duration-200 hover:scale-105"
          >
            <Lock className="w-5 h-5" />
            Ver vault privado
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Similar models section
// ---------------------------------------------------------------------------
function SimilarModelsSection({ models, currentModel, onSimilarClick }) {
  if (!models?.length) return null;

  return (
    <section className="bg-gray-950 py-14 md:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <p className="text-purple-400 text-xs uppercase tracking-widest font-semibold mb-1">También te puede gustar</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
          Si te gusta {currentModel.name}, también podrías ver…
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {models.map((model) => (
            <SimilarModelCard key={model.slug} model={model} onCTAClick={onSimilarClick} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SimilarModelCard({ model, onCTAClick }) {
  const handleLiveClick = (e) => {
    e.preventDefault();
    onCTAClick(model);
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-white/5 hover:border-white/15 transition-all duration-300 hover:scale-[1.02]">
      <div className="relative" style={{ aspectRatio: '3/4' }}>
        <ModelImg
          src={model.heroImage}
          alt={model.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        {/* Live badge */}
        {model.isLive && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            En vivo
          </div>
        )}

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-white font-bold text-sm mb-2 truncate">{model.name}</p>
          <p className="text-white/50 text-xs mb-3 truncate hidden sm:block">{model.tagline}</p>

          <div className="flex gap-2">
            <Link
              to={`/model/${model.slug}`}
              className="flex-1 text-center bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2 px-2 rounded-lg border border-white/10 hover:border-white/25 transition-colors"
            >
              Ver perfil
            </Link>
            <button
              onClick={handleLiveClick}
              className="flex items-center justify-center bg-red-600/80 hover:bg-red-600 text-white text-xs p-2 rounded-lg transition-colors"
              aria-label="Ver en vivo"
            >
              <Play className="w-3 h-3 fill-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Footer CTA bar
// ---------------------------------------------------------------------------
function FooterCTA({ model, onCTAClick }) {
  return (
    <section className="bg-black py-12 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 text-center">
        {model.isLive && (
          <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-600/30 text-red-400 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-wider">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            {model.name} está en vivo ahora mismo
          </div>
        )}
        <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
          No te pierdas nada más
        </h3>
        <p className="text-gray-500 text-sm mb-8">Accede ahora y ve a {model.name} en tiempo real.</p>
        <button
          onClick={() => onCTAClick('footer_cta')}
          className="group inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-200 shadow-xl shadow-red-900/50 hover:scale-105"
        >
          <ExternalLink className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          Acceder ahora
        </button>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------
export default function ModelProfilePage() {
  const { slug } = useParams();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const model = affiliateModels.find((m) => m.slug === slug);

  if (!model) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center px-4">
          <Lock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h1 className="text-white text-2xl font-bold mb-2">Modelo no encontrada</h1>
          <p className="text-gray-500 text-sm mb-6">El perfil que buscas no existe o no está disponible.</p>
          <Link to="/" className="text-purple-400 hover:text-purple-300 transition-colors text-sm">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const handleAffiliateClick = (placement) => {
    trackAffiliateClick({
      modelSlug: model.slug,
      placement,
      affiliateUrl: model.affiliateUrl,
    });
    window.open(model.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSimilarClick = (similarModel) => {
    trackAffiliateClick({
      modelSlug: similarModel.slug,
      placement: 'similar_models_cta',
      affiliateUrl: similarModel.affiliateUrl,
    });
    window.open(similarModel.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const lightboxNext = () =>
    setLightboxIndex((prev) => (prev + 1) % model.galleryImages.length);
  const lightboxPrev = () =>
    setLightboxIndex((prev) => (prev - 1 + model.galleryImages.length) % model.galleryImages.length);

  const similarModels = (model.similarModels ?? [])
    .map((s) => affiliateModels.find((m) => m.slug === s))
    .filter(Boolean);

  return (
    <div className="bg-black min-h-screen font-sans">
      <HeroSection model={model} onCTAClick={handleAffiliateClick} />
      <CarouselSection
        images={model.galleryImages}
        onImageClick={openLightbox}
        onCTAClick={handleAffiliateClick}
      />
      <GallerySection images={model.galleryImages} onImageClick={openLightbox} />
      <LockedSection model={model} onCTAClick={handleAffiliateClick} />
      <SimilarModelsSection
        models={similarModels}
        currentModel={model}
        onSimilarClick={handleSimilarClick}
      />
      <FooterCTA model={model} onCTAClick={handleAffiliateClick} />

      {lightboxOpen && (
        <Lightbox
          images={model.galleryImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={lightboxPrev}
          onNext={lightboxNext}
        />
      )}
    </div>
  );
}
