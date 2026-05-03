import { supabase } from "../lib/supabase";

const CREATOR_MEDIA_BUCKET = "creator-media";
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

function mapCreatorProfile(row) {
  if (!row) return null;

  return {
    id: row.id,
    userId: row.user_id,
    displayName: row.display_name,
    slug: row.slug,
    bio: row.bio || "",
    avatarUrl: row.avatar_url || null,
    coverUrl: row.cover_url || null,
    whatsapp: row.whatsapp || null,
    isActive: row.is_active === true,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapCreatorPost(row) {
  if (!row) return null;

  const description = row.description || "";

  return {
    id: row.id,
    creatorId: row.creator_id,
    title: row.title || "Sin titulo",
    description,
    excerpt: description,
    visibility: row.visibility,
    mediaType: row.media_type,
    coverPath: row.cover_path || null,
    isActive: row.is_active === true,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function sanitizeFileName(fileName) {
  const trimmed = String(fileName || "image").trim().toLowerCase();
  const safe = trimmed
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return safe || "image";
}

async function getCurrentUserId() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }

  return user?.id || null;
}

async function getOwnedCreatorProfileId() {
  const userId = await getCurrentUserId();
  if (!userId) {
    return { creatorId: null, error: null };
  }

  const { data, error } = await supabase
    .from("creator_profiles")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    return { creatorId: null, error };
  }

  return { creatorId: data?.id || null, error: null };
}

export async function getMyCreatorProfile() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return { data: null, error: null };
    }

    const { data: profileRow, error: profileError } = await supabase
      .from("creator_profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (profileError) {
      return { data: null, error: profileError };
    }

    if (!profileRow) {
      return { data: null, error: null };
    }

    const creator = mapCreatorProfile(profileRow);

    const [publicPostsResult, subscriberPostsResult, subscriptionsResult] = await Promise.all([
      supabase
        .from("creator_posts")
        .select("id", { count: "exact", head: true })
        .eq("creator_id", creator.id)
        .eq("visibility", "public"),
      supabase
        .from("creator_posts")
        .select("id", { count: "exact", head: true })
        .eq("creator_id", creator.id)
        .eq("visibility", "subscribers"),
      supabase
        .from("creator_subscriptions")
        .select("id", { count: "exact", head: true })
        .eq("creator_id", creator.id)
        .eq("status", "active"),
    ]);

    const stats = {
      publicPosts: publicPostsResult.count ?? 0,
      privatePosts: subscriberPostsResult.count ?? 0,
      subscribers: subscriptionsResult.count ?? 0,
    };

    return {
      data: {
        ...creator,
        onboardingStatus: creator.isActive ? "active" : "draft",
        stats,
      },
      error: null,
    };
  } catch (error) {
    return { data: null, error };
  }
}

export async function getCreatorBySlug(slug) {
  try {
    const normalizedSlug = String(slug || "").trim().toLowerCase();
    if (!normalizedSlug) {
      return { data: null, error: null };
    }

    const { data, error } = await supabase
      .from("creator_profiles")
      .select("*")
      .eq("slug", normalizedSlug)
      .eq("is_active", true)
      .maybeSingle();

    if (error) {
      return { data: null, error };
    }

    return { data: mapCreatorProfile(data), error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function getPublicPosts(creatorId) {
  try {
    if (!creatorId) {
      return { data: [], error: null };
    }

    const { data, error } = await supabase
      .from("creator_posts")
      .select("*")
      .eq("creator_id", creatorId)
      .eq("visibility", "public")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) {
      return { data: [], error };
    }

    return { data: (data || []).map(mapCreatorPost), error: null };
  } catch (error) {
    return { data: [], error };
  }
}

export function getCreatorMediaPublicUrl(path) {
  if (!path) return null;
  const { data } = supabase.storage.from(CREATOR_MEDIA_BUCKET).getPublicUrl(path);
  return data?.publicUrl || null;
}

export async function hasActiveSubscription(creatorId) {
  try {
    const userId = await getCurrentUserId();
    if (!userId || !creatorId) {
      return { data: false, error: null };
    }

    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from("creator_subscriptions")
      .select("id")
      .eq("fan_user_id", userId)
      .eq("creator_id", creatorId)
      .eq("status", "active")
      .gt("current_period_end", nowIso)
      .limit(1);

    if (error) {
      return { data: false, error };
    }

    return { data: Array.isArray(data) && data.length > 0, error: null };
  } catch (error) {
    return { data: false, error };
  }
}

export async function uploadCreatorImage(file, options = {}) {
  try {
    if (!file) {
      return { data: null, error: { message: "Selecciona una imagen para subir." } };
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return { data: null, error: { message: "Formato no permitido. Usa JPG, PNG o WEBP." } };
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return { data: null, error: { message: "La imagen supera el maximo de 5MB." } };
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      return { data: null, error: userError };
    }

    if (!user?.id) {
      return { data: null, error: { message: "Debes iniciar sesion para subir imagenes." } };
    }

    const timestamp = Date.now();
    const safeFileName = sanitizeFileName(file.name);
    const scope = options?.scope || "posts";
    const path = `creators/${user.id}/${scope}/${timestamp}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from(CREATOR_MEDIA_BUCKET)
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      return { data: null, error: uploadError };
    }

    return {
      data: {
        path,
        publicUrl: getCreatorMediaPublicUrl(path),
      },
      error: null,
    };
  } catch (error) {
    return { data: null, error };
  }
}

export async function getPrivatePostsIfSubscribed(creatorId) {
  try {
    const subscriptionResult = await hasActiveSubscription(creatorId);
    if (subscriptionResult?.error) {
      return { data: [], error: subscriptionResult.error };
    }

    if (subscriptionResult?.data !== true) {
      return { data: [], error: null };
    }

    const { data, error } = await supabase
      .from("creator_posts")
      .select("*")
      .eq("creator_id", creatorId)
      .eq("visibility", "subscribers")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) {
      return { data: [], error };
    }

    return { data: (data || []).map(mapCreatorPost), error: null };
  } catch (error) {
    return { data: [], error };
  }
}

export async function createPost(payload = {}) {
  try {
    const { creatorId, error: ownerError } = await getOwnedCreatorProfileId();
    if (ownerError) {
      return { data: null, error: ownerError };
    }

    if (!creatorId) {
      return {
        data: null,
        error: { message: "Creator profile not found for current user." },
      };
    }

    const insertPayload = {
      creator_id: creatorId,
      title: payload?.title ?? null,
      description: payload?.description ?? null,
      visibility: payload?.visibility ?? "public",
      media_type: payload?.mediaType ?? "image",
      cover_path: payload?.coverPath ?? null,
      is_active: payload?.isActive ?? true,
    };

    const { data, error } = await supabase
      .from("creator_posts")
      .insert(insertPayload)
      .select("*")
      .single();

    if (error) {
      return { data: null, error };
    }

    return { data: mapCreatorPost(data), error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function updatePost(id, payload = {}) {
  try {
    const { creatorId, error: ownerError } = await getOwnedCreatorProfileId();
    if (ownerError) {
      return { data: null, error: ownerError };
    }

    if (!creatorId || !id) {
      return { data: null, error: { message: "Post update is not available." } };
    }

    const updatePayload = {};
    if (payload?.title !== undefined) updatePayload.title = payload.title;
    if (payload?.description !== undefined) updatePayload.description = payload.description;
    if (payload?.visibility !== undefined) updatePayload.visibility = payload.visibility;
    if (payload?.mediaType !== undefined) updatePayload.media_type = payload.mediaType;
    if (payload?.coverPath !== undefined) updatePayload.cover_path = payload.coverPath;
    if (payload?.isActive !== undefined) updatePayload.is_active = payload.isActive;

    const { data, error } = await supabase
      .from("creator_posts")
      .update(updatePayload)
      .eq("id", id)
      .eq("creator_id", creatorId)
      .select("*")
      .maybeSingle();

    if (error) {
      return { data: null, error };
    }

    return { data: mapCreatorPost(data), error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function deletePost(id) {
  try {
    const { creatorId, error: ownerError } = await getOwnedCreatorProfileId();
    if (ownerError) {
      return { data: null, error: ownerError };
    }

    if (!creatorId || !id) {
      return { data: null, error: { message: "Post delete is not available." } };
    }

    const { data, error } = await supabase
      .from("creator_posts")
      .delete()
      .eq("id", id)
      .eq("creator_id", creatorId)
      .select("id")
      .maybeSingle();

    if (error) {
      return { data: null, error };
    }

    return { data: data || { id }, error: null };
  } catch (error) {
    return { data: null, error };
  }
}
