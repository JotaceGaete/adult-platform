// Static affiliate model data — no Supabase, no uploads, no auth required.
// Images use picsum.photos seeds as placeholders; replace with real CDN URLs in production.

const affiliateModels = [
  {
    slug: "eva-luna",
    name: "Eva Luna",
    tagline: "Sensual, misteriosa y directa al corazón.",
    bio: "Modelo independiente con más de 3 años creando contenido exclusivo. Transmite en vivo cada noche desde las 10pm. Una experiencia que no olvidarás.",
    affiliateUrl: "https://onlyfans.com/eva-luna",
    isLive: true,
    badges: ["Top Creator", "Premium", "Verified"],
    heroImage: "https://picsum.photos/seed/evaluna-hero/1400/800",
    galleryImages: [
      { id: 1, url: "https://picsum.photos/seed/evaluna-g1/900/600", caption: "" },
      { id: 2, url: "https://picsum.photos/seed/evaluna-g2/900/600", caption: "" },
      { id: 3, url: "https://picsum.photos/seed/evaluna-g3/900/600", caption: "" },
      { id: 4, url: "https://picsum.photos/seed/evaluna-g4/900/600", caption: "" },
      { id: 5, url: "https://picsum.photos/seed/evaluna-g5/900/600", caption: "" },
      { id: 6, url: "https://picsum.photos/seed/evaluna-g6/900/600", caption: "" },
    ],
    hotPreviewImages: [
      "https://picsum.photos/seed/evaluna-h1/500/700",
      "https://picsum.photos/seed/evaluna-h2/500/700",
      "https://picsum.photos/seed/evaluna-h3/500/700",
    ],
    similarModels: ["mia-rose", "sofia-dark", "luna-vera"],
  },
  {
    slug: "mia-rose",
    name: "Mia Rose",
    tagline: "Dulce por fuera, fuego por dentro.",
    bio: "Creadora de contenido con estilo propio. Online todos los días.",
    affiliateUrl: "https://onlyfans.com/mia-rose",
    isLive: false,
    badges: ["Rising Star"],
    heroImage: "https://picsum.photos/seed/miarose-hero/1400/800",
    galleryImages: [
      { id: 1, url: "https://picsum.photos/seed/miarose-g1/900/600", caption: "" },
      { id: 2, url: "https://picsum.photos/seed/miarose-g2/900/600", caption: "" },
      { id: 3, url: "https://picsum.photos/seed/miarose-g3/900/600", caption: "" },
      { id: 4, url: "https://picsum.photos/seed/miarose-g4/900/600", caption: "" },
    ],
    hotPreviewImages: [
      "https://picsum.photos/seed/miarose-h1/500/700",
      "https://picsum.photos/seed/miarose-h2/500/700",
    ],
    similarModels: ["eva-luna", "luna-vera", "sofia-dark"],
  },
  {
    slug: "sofia-dark",
    name: "Sofía Dark",
    tagline: "Oscura, intensa y adictiva.",
    bio: "Especialista en contenido de alto impacto. Sus lives son legendarios.",
    affiliateUrl: "https://onlyfans.com/sofia-dark",
    isLive: true,
    badges: ["Trending", "Premium"],
    heroImage: "https://picsum.photos/seed/sofiadark-hero/1400/800",
    galleryImages: [
      { id: 1, url: "https://picsum.photos/seed/sofiadark-g1/900/600", caption: "" },
      { id: 2, url: "https://picsum.photos/seed/sofiadark-g2/900/600", caption: "" },
      { id: 3, url: "https://picsum.photos/seed/sofiadark-g3/900/600", caption: "" },
      { id: 4, url: "https://picsum.photos/seed/sofiadark-g4/900/600", caption: "" },
      { id: 5, url: "https://picsum.photos/seed/sofiadark-g5/900/600", caption: "" },
    ],
    hotPreviewImages: [
      "https://picsum.photos/seed/sofiadark-h1/500/700",
      "https://picsum.photos/seed/sofiadark-h2/500/700",
      "https://picsum.photos/seed/sofiadark-h3/500/700",
    ],
    similarModels: ["eva-luna", "mia-rose", "luna-vera"],
  },
  {
    slug: "luna-vera",
    name: "Luna Vera",
    tagline: "Elegante, sensible y completamente real.",
    bio: "Creadora original con una comunidad apasionada. Contenido diario sin filtros.",
    affiliateUrl: "https://onlyfans.com/luna-vera",
    isLive: false,
    badges: ["Verified", "New"],
    heroImage: "https://picsum.photos/seed/lunavera-hero/1400/800",
    galleryImages: [
      { id: 1, url: "https://picsum.photos/seed/lunavera-g1/900/600", caption: "" },
      { id: 2, url: "https://picsum.photos/seed/lunavera-g2/900/600", caption: "" },
      { id: 3, url: "https://picsum.photos/seed/lunavera-g3/900/600", caption: "" },
    ],
    hotPreviewImages: [
      "https://picsum.photos/seed/lunavera-h1/500/700",
      "https://picsum.photos/seed/lunavera-h2/500/700",
    ],
    similarModels: ["eva-luna", "sofia-dark", "mia-rose"],
  },
];

export default affiliateModels;
