import { affiliateModels } from "../data/affiliateModels";

const STORAGE_KEY = "adult-platform-admin-models";

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function readStorage() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn("[admin-models] failed to read local storage", error);
    return null;
  }
}

function writeStorage(payload) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function mapAffiliateSeed() {
  const images = [];
  const models = affiliateModels.map((model, modelIndex) => {
    const id = `model-${model.slug}`;

    (model.galleryImages || []).forEach((imageUrl, index) => {
      images.push({
        id: `img-public-${model.slug}-${index + 1}`,
        model_id: id,
        image_url: imageUrl,
        type: "public",
        order_index: index,
      });
    });

    (model.hotPreviewImages || []).forEach((imageUrl, index) => {
      images.push({
        id: `img-hot-${model.slug}-${index + 1}`,
        model_id: id,
        image_url: imageUrl,
        type: "hot",
        order_index: index,
      });
    });

    return {
      id,
      name: model.name,
      slug: model.slug,
      bio: model.bio || "",
      hero_image: model.heroImage || "",
      affiliate_url: model.affiliateUrl || "",
      is_online: model.status === "online",
      created_at: new Date(Date.UTC(2026, 0, modelIndex + 1)).toISOString(),
      updated_at: new Date(Date.UTC(2026, 0, modelIndex + 1)).toISOString(),
    };
  });

  return { models, model_images: images };
}

function ensureStore() {
  const existing = readStorage();

  if (existing?.models && existing?.model_images) {
    return existing;
  }

  const seeded = mapAffiliateSeed();
  writeStorage(seeded);
  return seeded;
}

function sortImages(images = []) {
  return [...images].sort((a, b) => {
    if (a.type !== b.type) {
      return a.type.localeCompare(b.type);
    }
    return (a.order_index || 0) - (b.order_index || 0);
  });
}

export function buildModelLandingPath(slug) {
  return `/model/${slug}`;
}

export function getAdminModels() {
  const store = ensureStore();

  const data = (store.models || []).map((model) => {
    const images = (store.model_images || []).filter((image) => image.model_id === model.id);
    return {
      ...model,
      publicImageCount: images.filter((image) => image.type === "public").length,
      hotImageCount: images.filter((image) => image.type === "hot").length,
    };
  });

  return data.sort((a, b) => a.name.localeCompare(b.name));
}

export function getAdminModelById(modelId) {
  const store = ensureStore();
  const model = (store.models || []).find((entry) => entry.id === modelId) || null;

  if (!model) {
    return null;
  }

  return {
    ...model,
    images: sortImages((store.model_images || []).filter((image) => image.model_id === model.id)),
  };
}

export function createEmptyAdminModel() {
  return {
    id: null,
    name: "",
    slug: "",
    bio: "",
    hero_image: "",
    affiliate_url: "",
    is_online: true,
    images: [],
  };
}

export function createImageDraft({ imageUrl, type = "public", orderIndex = 0 }) {
  return {
    id: createId("image"),
    model_id: null,
    image_url: imageUrl,
    type,
    order_index: orderIndex,
  };
}

export function saveAdminModel(modelInput) {
  const store = ensureStore();
  const nowIso = new Date().toISOString();
  const modelId = modelInput.id || createId("model");
  const normalizedSlug = slugify(modelInput.slug || modelInput.name);

  const baseModel = {
    id: modelId,
    name: String(modelInput.name || "").trim(),
    slug: normalizedSlug,
    bio: String(modelInput.bio || "").trim(),
    hero_image: String(modelInput.hero_image || "").trim(),
    affiliate_url: String(modelInput.affiliate_url || "").trim(),
    is_online: modelInput.is_online === true,
    updated_at: nowIso,
  };

  const previous = (store.models || []).find((entry) => entry.id === modelId);

  const nextModel = {
    ...baseModel,
    created_at: previous?.created_at || nowIso,
  };

  const nextModels = previous
    ? (store.models || []).map((entry) => (entry.id === modelId ? nextModel : entry))
    : [...(store.models || []), nextModel];

  const remainingImages = (store.model_images || []).filter((image) => image.model_id !== modelId);
  const nextImages = (modelInput.images || []).map((image, index) => ({
    id: image.id || createId("image"),
    model_id: modelId,
    image_url: image.image_url,
    type: image.type === "hot" ? "hot" : "public",
    order_index: index,
  }));

  const payload = {
    models: nextModels,
    model_images: [...remainingImages, ...nextImages],
  };

  writeStorage(payload);

  return {
    ...nextModel,
    images: nextImages,
  };
}

export function deleteAdminModel(modelId) {
  const store = ensureStore();
  const payload = {
    models: (store.models || []).filter((model) => model.id !== modelId),
    model_images: (store.model_images || []).filter((image) => image.model_id !== modelId),
  };

  writeStorage(payload);
}
