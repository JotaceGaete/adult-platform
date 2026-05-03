import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Lock, Play, ChevronLeft, Star, Zap, Eye } from 'lucide-react';
import affiliateModels from '../../data/affiliateModels';
import { trackAffiliateClick } from '../../utils/affiliateTracking';

function ModelImg({ src, alt = '', className = '' }) {
  const [error, setError] = useState(false);
  if (!src || error) {
    return (
      <div className={`bg-gradient-to-br from-gray-800 via-purple-950 to-gray-900 flex items-center justify-center ${className}`}>
        <Lock className="w-8 h-8 text-gray-700" />
      </div>
    );
  }
  return (
    <img src={src} alt={alt} className={className} onError={() => setError(true)} />
  );
}

// Simulated vault tiers
const vaultTiers = [
  {
    id: 'basic',
    label: 'Básico',
    description: 'Galería mensual + 5 fotos exclusivas',
    badge: null,
  },
  {
    id: 'premium',
    label: 'Premium',
    description: 'Todo lo básico + videos privados + chat directo',
    badge: 'Más popular',
  },
  {
    id: 'vip',
    label: 'VIP',
    description: 'Acceso total + shows privados + contenido personalizado',
    badge: 'Acceso total',
  },
];

export default function ModelVaultPage() {
  const { slug } = useParams();
  const model = affiliateModels.find((m) => m.slug === slug);

  if (!model) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center px-4">
          <Lock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h1 className="text-white text-2xl font-bold mb-2">Vault no encontrado</h1>
          <p className="text-gray-500 text-sm mb-6">Este perfil no existe o no está disponible.</p>
          <Link to="/" className="text-purple-400 hover:text-purple-300 transition-colors text-sm">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const handleUnlock = () => {
    trackAffiliateClick({
      modelSlug: model.slug,
      placement: 'vault_unlock_cta',
      affiliateUrl: model.affiliateUrl,
    });
    window.open(model.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-black font-sans">
      {/* Hero strip */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <ModelImg
          src={model.heroImage}
          alt={model.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        {/* Back link */}
        <Link
          to={`/model/${model.slug}`}
          className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver al perfil
        </Link>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-20 -mt-12 relative z-10">
        {/* Model identity */}
        <div className="flex items-end gap-5 mb-10">
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-purple-600/60 shadow-xl shadow-purple-900/50 flex-shrink-0">
            <ModelImg
              src={model.heroImage}
              alt={model.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl md:text-3xl font-black text-white">{model.name}</h1>
              {model.isLive && (
                <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  En vivo
                </span>
              )}
            </div>
            <p className="text-gray-400 text-sm">{model.tagline}</p>
            <div className="flex gap-1.5 mt-2">
              {model.badges?.map((b) => (
                <span
                  key={b}
                  className="text-[10px] text-purple-300 bg-purple-900/30 border border-purple-700/30 px-2 py-0.5 rounded-full flex items-center gap-1"
                >
                  <Star className="w-2.5 h-2.5" />
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Vault lock card */}
        <div className="relative rounded-3xl border border-white/8 bg-gray-900/60 backdrop-blur-sm overflow-hidden mb-8">
          {/* Ambient */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-purple-900/20 blur-[80px] pointer-events-none" />

          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-900/40 border border-purple-700/30 mb-6">
              <Lock className="w-8 h-8 text-purple-400" />
            </div>

            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
              Vault privado de {model.name}
            </h2>
            <p className="text-gray-400 text-base max-w-md mx-auto mb-8 leading-relaxed">
              Aquí vive el contenido que no está en ningún otro lado.
              Desbloquea para acceder a todo lo exclusivo.
            </p>

            {/* Blurred previews */}
            {model.hotPreviewImages?.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-8 max-w-xs mx-auto">
                {model.hotPreviewImages.map((url, i) => (
                  <div
                    key={i}
                    className="relative rounded-xl overflow-hidden border border-white/5"
                    style={{ aspectRatio: '3/4' }}
                  >
                    <ModelImg
                      src={url}
                      alt=""
                      className="w-full h-full object-cover blur-lg scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-white/30" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handleUnlock}
              className="group inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-200 shadow-xl shadow-red-900/50 hover:scale-105 w-full sm:w-auto"
            >
              <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Desbloquear vault ahora
            </button>

            <p className="text-gray-600 text-xs mt-4">
              Serás redirigido a la plataforma oficial de {model.name}
            </p>
          </div>
        </div>

        {/* Vault tier cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {vaultTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl border p-5 transition-all duration-200 cursor-default ${
                tier.badge
                  ? 'border-purple-600/50 bg-purple-900/15'
                  : 'border-white/8 bg-gray-900/40'
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                  {tier.badge}
                </div>
              )}
              <p className={`font-bold text-sm mb-2 ${tier.badge ? 'text-purple-300' : 'text-white/70'}`}>
                {tier.label}
              </p>
              <p className="text-gray-500 text-xs leading-relaxed">{tier.description}</p>
            </div>
          ))}
        </div>

        {/* Secondary CTA — go live */}
        <div className="rounded-2xl border border-white/5 bg-gray-900/30 p-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div>
            <p className="text-white font-semibold text-sm">¿Prefieres verla en vivo?</p>
            <p className="text-gray-500 text-xs mt-0.5">{model.name} transmite cada noche.</p>
          </div>
          <button
            onClick={() => {
              trackAffiliateClick({
                modelSlug: model.slug,
                placement: 'vault_live_cta',
                affiliateUrl: model.affiliateUrl,
              });
              window.open(model.affiliateUrl, '_blank', 'noopener,noreferrer');
            }}
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-white" />
            Ver en vivo
          </button>
        </div>
      </div>
    </div>
  );
}
