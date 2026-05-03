const FALLBACK_IMAGE = "/demo/luna.svg";
const CMS_STORAGE_KEY = "adult-platform-admin-models";

const baseModels = [
  {
    name: "Eva Luna",
    slug: "eva-luna",
    ageLabel: "21+",
    tagline: "Mirada segura, luces tenues y una energia que cambia la noche.",
    bio: "Eva mezcla editorial nocturno, glamour sobrio y una presencia intensa que suele desaparecer rapido cuando entra en vivo.",
    status: "online",
    heroImage: "/demo/luna.svg",
    galleryImages: ["/demo/luna.svg", "/demo/noir.svg", "/demo/valentina.svg", "/demo/astra.svg"],
    hotPreviewImages: ["/demo/luna.svg", "/demo/valentina.svg", "/demo/noir.svg"],
    affiliateUrl: "https://example.com/aff/eva-luna",
    vault: {
      introTitle: "Vault privado de Eva Luna",
      introText: "Una seleccion mas intima, con progresion visual y piezas reservadas para quienes completan la accion afiliada.",
      freeMedia: [
        { type: "image", src: "/demo/luna.svg", title: "Editorial nocturna" },
        { type: "image", src: "/demo/noir.svg", title: "Luz lateral" },
        { type: "image", src: "/demo/valentina.svg", title: "Close-up premium" },
      ],
      lockedMedia: [
        { type: "image", src: "/demo/astra.svg", title: "Backstage velvet" },
        { type: "image", src: "/demo/luna.svg", title: "Private sequence" },
        { type: "image", src: "/demo/noir.svg", title: "Late hour set" },
      ],
      unlockAction: {
        label: "Entrar a verla en vivo",
        affiliateUrl: "https://example.com/aff/eva-luna",
      },
    },
    similarSlugs: ["sofi-noir", "valentina-rose", "maya-velvet"],
  },
  {
    name: "Sofi Noir",
    slug: "sofi-noir",
    ageLabel: "22+",
    tagline: "Estetica noir, actitud tranquila y una tension que se siente a distancia.",
    bio: "Sofi cuida cada encuadre como una editorial privada: sombras suaves, ritmo lento y una presencia magnetica para quienes llegan a tiempo.",
    status: "online",
    heroImage: "/demo/noir.svg",
    galleryImages: ["/demo/noir.svg", "/demo/astra.svg", "/demo/luna.svg", "/demo/sienna.svg"],
    hotPreviewImages: ["/demo/noir.svg", "/demo/sienna.svg", "/demo/astra.svg"],
    affiliateUrl: "https://example.com/aff/sofi-noir",
    vault: {
      introTitle: "Vault privado de Sofi Noir",
      introText: "Sombras largas, atmosfera cuidada y una biblioteca reservada que continua fuera de la portada principal.",
      freeMedia: [
        { type: "image", src: "/demo/noir.svg", title: "Noir portrait" },
        { type: "image", src: "/demo/astra.svg", title: "Lounge lights" },
        { type: "image", src: "/demo/luna.svg", title: "Soft contrast" },
      ],
      lockedMedia: [
        { type: "image", src: "/demo/sienna.svg", title: "Hidden chapter" },
        { type: "image", src: "/demo/noir.svg", title: "After midnight" },
        { type: "image", src: "/demo/astra.svg", title: "Members cut" },
      ],
      unlockAction: {
        label: "Entrar a verla en vivo",
        affiliateUrl: "https://example.com/aff/sofi-noir",
      },
    },
    similarSlugs: ["eva-luna", "maya-velvet", "valentina-rose"],
  },
  {
    name: "Valentina Rose",
    slug: "valentina-rose",
    ageLabel: "20+",
    tagline: "Luz dorada, elegancia latina y sesiones que suelen durar poco.",
    bio: "Valentina tiene una vibra de escapada premium: tonos calidos, juego visual y una cercania natural que convierte cada preview en invitacion.",
    status: "offline",
    heroImage: "/demo/valentina.svg",
    galleryImages: ["/demo/valentina.svg", "/demo/luna.svg", "/demo/sienna.svg", "/demo/noir.svg"],
    hotPreviewImages: ["/demo/valentina.svg", "/demo/luna.svg", "/demo/sienna.svg"],
    affiliateUrl: "https://example.com/aff/valentina-rose",
    vault: {
      introTitle: "Vault privado de Valentina Rose",
      introText: "Tonos calidos, encuadres dorados y una capa privada que se libera al completar la accion sugerida.",
      freeMedia: [
        { type: "image", src: "/demo/valentina.svg", title: "Golden frame" },
        { type: "image", src: "/demo/luna.svg", title: "Sunset profile" },
        { type: "image", src: "/demo/sienna.svg", title: "Rose detail" },
      ],
      lockedMedia: [
        { type: "image", src: "/demo/noir.svg", title: "Private angle" },
        { type: "image", src: "/demo/valentina.svg", title: "Members edit" },
        { type: "image", src: "/demo/luna.svg", title: "Exclusive set" },
      ],
      unlockAction: {
        label: "Entrar a verla en vivo",
        affiliateUrl: "https://example.com/aff/valentina-rose",
      },
    },
    similarSlugs: ["eva-luna", "maya-velvet", "sofi-noir"],
  },
  {
    name: "Maya Velvet",
    slug: "maya-velvet",
    ageLabel: "23+",
    tagline: "Velvet lounge, sonrisa precisa y una presencia que escala rapido.",
    bio: "Maya se mueve entre lifestyle de lujo y tension sugerente. Sus directos suelen tener un ritmo ascendente que engancha desde la primera escena.",
    status: "online",
    heroImage: "/demo/astra.svg",
    galleryImages: ["/demo/astra.svg", "/demo/noir.svg", "/demo/valentina.svg", "/demo/luna.svg"],
    hotPreviewImages: ["/demo/astra.svg", "/demo/noir.svg", "/demo/luna.svg"],
    affiliateUrl: "https://example.com/aff/maya-velvet",
    vault: {
      introTitle: "Vault privado de Maya Velvet",
      introText: "Velvet lounge, ritmo ascendente y material reservado para una salida afiliada clara y controlada.",
      freeMedia: [
        { type: "image", src: "/demo/astra.svg", title: "Velvet lounge" },
        { type: "image", src: "/demo/noir.svg", title: "Late glow" },
        { type: "image", src: "/demo/valentina.svg", title: "Silk scene" },
      ],
      lockedMedia: [
        { type: "image", src: "/demo/luna.svg", title: "Inner room" },
        { type: "image", src: "/demo/astra.svg", title: "After hours" },
        { type: "image", src: "/demo/noir.svg", title: "Private reel" },
      ],
      unlockAction: {
        label: "Entrar a verla en vivo",
        affiliateUrl: "https://example.com/aff/maya-velvet",
      },
    },
    similarSlugs: ["sofi-noir", "eva-luna", "valentina-rose"],
  },
  {
    name: "Lina A",
    slug: "lina-a",
    ageLabel: "21+",
    tagline: "Estilo limpio, mirada fija y una estetica suave con tension constante.",
    bio: "Lina combina retrato editorial, ambiente privado y una progresion visual pensada para llevar a la accion afiliada sin ruido innecesario.",
    status: "online",
    heroImage: "/demo/sienna.svg",
    galleryImages: ["/demo/sienna.svg", "/demo/luna.svg", "/demo/noir.svg", "/demo/valentina.svg"],
    hotPreviewImages: ["/demo/sienna.svg", "/demo/astra.svg", "/demo/noir.svg"],
    affiliateUrl: "https://example.com/aff/lina-a",
    vault: {
      introTitle: "Vault privado de Lina A",
      introText: "Una biblioteca privada con piezas libres al frente y una segunda capa que se desbloquea despues de completar la accion afiliada.",
      freeMedia: [
        { type: "image", src: "/demo/sienna.svg", title: "Soft entry" },
        { type: "image", src: "/demo/luna.svg", title: "Quiet frame" },
        { type: "image", src: "/demo/noir.svg", title: "Studio detail" },
      ],
      lockedMedia: [
        { type: "image", src: "/demo/astra.svg", title: "Private lounge" },
        { type: "image", src: "/demo/valentina.svg", title: "After dark edit" },
        { type: "image", src: "/demo/sienna.svg", title: "Restricted chapter" },
      ],
      unlockAction: {
        label: "Entrar a verla en vivo",
        affiliateUrl: "https://example.com/aff/lina-a",
      },
    },
    similarSlugs: ["eva-luna", "sofi-noir", "maya-velvet"],
  },
];

function buildStaticModelMap(models) {
  return Object.fromEntries(models.map((model) => [model.slug, model]));
}

function normalizeVault(model) {
  return {
    introTitle: model.vault?.introTitle || `Vault privado de ${model.name}`,
    introText: model.vault?.introText || "",
    freeMedia: (model.vault?.freeMedia || []).filter(Boolean),
    lockedMedia: (model.vault?.lockedMedia || []).filter(Boolean),
    unlockAction: {
      label: model.vault?.unlockAction?.label || "Entrar a verla en vivo",
      affiliateUrl: model.vault?.unlockAction?.affiliateUrl || model.affiliateUrl,
    },
  };
}

function buildStaticAffiliateModels(models) {
  const staticMap = buildStaticModelMap(models);

  return models.map((model) => ({
    ...model,
    heroImage: model.heroImage || FALLBACK_IMAGE,
    galleryImages: (model.galleryImages || []).filter(Boolean),
    hotPreviewImages: (model.hotPreviewImages || []).filter(Boolean),
    vault: normalizeVault(model),
    similarModels: (model.similarSlugs || [])
      .map((slug) => staticMap[slug])
      .filter(Boolean)
      .map((similar) => ({
        name: similar.name,
        slug: similar.slug,
        image: similar.heroImage || FALLBACK_IMAGE,
        affiliateUrl: similar.affiliateUrl,
        status: similar.status,
      })),
  }));
}

function readDynamicModelsStore() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn("[affiliate-models] failed to read CMS storage", error);
    return null;
  }
}

function buildDynamicVault(model, publicImages, hotImages) {
  return {
    introTitle: `Vault privado de ${model.name}`,
    introText: `Una seleccion privada de ${model.name} construida desde el CMS interno y liberada tras la accion afiliada.`,
    freeMedia: publicImages.map((image, index) => ({
      type: "image",
      src: image.image_url,
      title: `Free media ${index + 1}`,
    })),
    lockedMedia: hotImages.map((image, index) => ({
      type: "image",
      src: image.image_url,
      title: `Locked media ${index + 1}`,
    })),
    unlockAction: {
      label: "Entrar a verla en vivo",
      affiliateUrl: model.affiliate_url,
    },
  };
}

function buildDynamicAffiliateModels(staticModels) {
  const store = readDynamicModelsStore();
  if (!store?.models) {
    return [];
  }

  const similarPool = [...store.models].sort((a, b) => a.name.localeCompare(b.name));

  return store.models.map((model) => {
    const images = (store.model_images || []).filter((image) => image.model_id === model.id);
    const publicImages = images
      .filter((image) => image.type === "public")
      .sort((a, b) => (a.order_index || 0) - (b.order_index || 0));
    const hotImages = images
      .filter((image) => image.type === "hot")
      .sort((a, b) => (a.order_index || 0) - (b.order_index || 0));

    const heroImage = model.hero_image || publicImages[0]?.image_url || hotImages[0]?.image_url || FALLBACK_IMAGE;
    const staticFallback = staticModels.find((entry) => entry.slug === model.slug);
    const vault = buildDynamicVault(model, publicImages, hotImages);

    return {
      id: model.id,
      name: model.name,
      slug: model.slug,
      ageLabel: staticFallback?.ageLabel || "18+",
      tagline: staticFallback?.tagline || `${model.name} esta lista para una salida editorial afiliada.`,
      bio: model.bio || staticFallback?.bio || "",
      status: model.is_online ? "online" : "offline",
      heroImage,
      galleryImages: publicImages.length ? publicImages.map((image) => image.image_url) : (staticFallback?.galleryImages || [heroImage]),
      hotPreviewImages: hotImages.length ? hotImages.map((image) => image.image_url) : (staticFallback?.hotPreviewImages || [heroImage]),
      affiliateUrl: model.affiliate_url || staticFallback?.affiliateUrl || "#",
      vault,
      similarModels: similarPool
        .filter((entry) => entry.slug !== model.slug)
        .slice(0, 3)
        .map((entry) => ({
          name: entry.name,
          slug: entry.slug,
          image: entry.hero_image || FALLBACK_IMAGE,
          affiliateUrl: entry.affiliate_url || "#",
          status: entry.is_online ? "online" : "offline",
        })),
    };
  });
}

const staticAffiliateModels = buildStaticAffiliateModels(baseModels);

export const affiliateModels = staticAffiliateModels;

export function getAffiliateModelBySlug(slug) {
  const normalizedSlug = String(slug || "").trim().toLowerCase();
  if (!normalizedSlug) {
    return null;
  }

  const dynamicModels = buildDynamicAffiliateModels(staticAffiliateModels);
  const dynamicMatch = dynamicModels.find((model) => model.slug === normalizedSlug);
  if (dynamicMatch) {
    return dynamicMatch;
  }

  return staticAffiliateModels.find((model) => model.slug === normalizedSlug) || null;
}

export const featuredAffiliateModels = staticAffiliateModels;
export const affiliateFallbackImage = FALLBACK_IMAGE;
