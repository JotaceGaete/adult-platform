import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardAppShell from "../../components/ui/DashboardAppShell";
import {
  buildModelLandingPath,
  createEmptyAdminModel,
  createImageDraft,
  getAdminModelById,
  saveAdminModel,
} from "../../services/adminModelsService";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function moveItem(items, index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }

  const next = [...items];
  const current = next[index];
  next[index] = next[targetIndex];
  next[targetIndex] = current;

  return next.map((item, position) => ({
    ...item,
    order_index: position,
  }));
}

export default function CreatorPostEditorPage() {
  const navigate = useNavigate();
  const { modelId } = useParams();
  const [formData, setFormData] = React.useState(createEmptyAdminModel());
  const [saving, setSaving] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");

  React.useEffect(() => {
    if (!modelId) {
      setFormData(createEmptyAdminModel());
      return;
    }

    const model = getAdminModelById(modelId);
    if (model) {
      setFormData(model);
    } else {
      setFormData(createEmptyAdminModel());
      setErrorMessage("No encontramos ese modelo para editar.");
    }
  }, [modelId]);

  const updateField = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleImagesSelected = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setErrorMessage("");

    try {
      const nextImages = await Promise.all(
        files.map(async (file, index) => {
          const imageUrl = await fileToDataUrl(file);
          return createImageDraft({
            imageUrl,
            type: "public",
            orderIndex: formData.images.length + index,
          });
        })
      );

      setFormData((current) => ({
        ...current,
        images: [...current.images, ...nextImages],
      }));
    } catch (error) {
      setErrorMessage("No pudimos procesar una o mas imagenes.");
    } finally {
      event.target.value = "";
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      if (!formData.name.trim()) {
        setErrorMessage("El nombre es obligatorio.");
        return;
      }

      if (!formData.affiliate_url.trim()) {
        setErrorMessage("El affiliate URL es obligatorio.");
        return;
      }

      const saved = saveAdminModel(formData);
      setFormData(saved);
      setSuccessMessage("Modelo guardada correctamente.");

      if (!modelId && saved.id) {
        navigate(`/creator/models/${saved.id}`, { replace: true });
      }
    } finally {
      setSaving(false);
    }
  };

  const publicImages = formData.images.filter((image) => image.type === "public");
  const hotImages = formData.images.filter((image) => image.type === "hot");
  const landingPath = formData.slug ? buildModelLandingPath(formData.slug) : null;

  return (
    <DashboardAppShell backgroundColor="#020617">
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Model editor</p>
            <h1 className="mt-3 text-3xl font-semibold">{modelId ? "Editar modelo afiliada" : "Nueva modelo afiliada"}</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              Gestiona nombre, slug, bio, hero, enlace afiliado y la biblioteca de imagenes para la landing publica.
            </p>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="grid gap-4">
                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Nombre</span>
                  <input
                    className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    placeholder="Eva Luna"
                  />
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Slug</span>
                  <input
                    className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                    value={formData.slug}
                    onChange={(event) => updateField("slug", event.target.value)}
                    placeholder="eva-luna"
                  />
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Bio</span>
                  <textarea
                    className="min-h-[140px] rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                    value={formData.bio}
                    onChange={(event) => updateField("bio", event.target.value)}
                    placeholder="Bio editorial de la modelo..."
                  />
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Hero image</span>
                  <input
                    className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                    value={formData.hero_image}
                    onChange={(event) => updateField("hero_image", event.target.value)}
                    placeholder="/demo/luna.svg o https://..."
                  />
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Affiliate URL</span>
                  <input
                    className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                    value={formData.affiliate_url}
                    onChange={(event) => updateField("affiliate_url", event.target.value)}
                    placeholder="https://example.com/aff/eva-luna"
                  />
                </label>

                <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm">
                  <input
                    checked={formData.is_online}
                    onChange={(event) => updateField("is_online", event.target.checked)}
                    type="checkbox"
                  />
                  <span>Marcar como en vivo</span>
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">Subir imagenes</span>
                  <input
                    accept="image/*"
                    className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none file:mr-4 file:rounded-full file:border-0 file:bg-emerald-300 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-950"
                    multiple
                    onChange={handleImagesSelected}
                    type="file"
                  />
                </label>

                <div className="grid gap-3">
                  {formData.images.map((image, index) => (
                    <div key={image.id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <div className="grid gap-4 md:grid-cols-[120px_1fr]">
                        <img alt={`Preview ${index + 1}`} className="h-28 w-full rounded-2xl object-cover" src={image.image_url} />
                        <div className="grid gap-3">
                          <label className="grid gap-2 text-sm">
                            <span className="text-slate-300">Tipo</span>
                            <select
                              className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none"
                              value={image.type}
                              onChange={(event) => {
                                const nextType = event.target.value === "hot" ? "hot" : "public";
                                setFormData((current) => ({
                                  ...current,
                                  images: current.images.map((entry) =>
                                    entry.id === image.id ? { ...entry, type: nextType } : entry
                                  ),
                                }));
                              }}
                            >
                              <option value="public">public</option>
                              <option value="hot">hot</option>
                            </select>
                          </label>

                          <div className="flex flex-wrap gap-2">
                            <button
                              className="rounded-full border border-cyan-300/30 px-3 py-2 text-xs text-cyan-200"
                              onClick={() => updateField("hero_image", image.image_url)}
                              type="button"
                            >
                              Usar como hero
                            </button>
                            <button
                              className="rounded-full border border-white/15 px-3 py-2 text-xs text-white"
                              onClick={() => {
                                setFormData((current) => ({
                                  ...current,
                                  images: moveItem(current.images, index, -1),
                                }));
                              }}
                              type="button"
                            >
                              Subir
                            </button>
                            <button
                              className="rounded-full border border-white/15 px-3 py-2 text-xs text-white"
                              onClick={() => {
                                setFormData((current) => ({
                                  ...current,
                                  images: moveItem(current.images, index, 1),
                                }));
                              }}
                              type="button"
                            >
                              Bajar
                            </button>
                            <button
                              className="rounded-full border border-rose-400/20 px-3 py-2 text-xs text-rose-200"
                              onClick={() => {
                                setFormData((current) => ({
                                  ...current,
                                  images: current.images.filter((entry) => entry.id !== image.id),
                                }));
                              }}
                              type="button"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {!formData.images.length && (
                    <div className="rounded-2xl border border-dashed border-white/15 p-5 text-sm text-slate-400">
                      Todavia no cargaste imagenes para esta modelo.
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    className="rounded-full bg-emerald-300 px-5 py-3 text-sm font-medium text-slate-950 disabled:opacity-60"
                    disabled={saving}
                    onClick={handleSave}
                    type="button"
                  >
                    {saving ? "Guardando..." : "Guardar modelo"}
                  </button>
                  <Link
                    className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white"
                    to="/creator/dashboard"
                  >
                    Volver al listado
                  </Link>
                  {landingPath ? (
                    <a
                      className="rounded-full border border-cyan-300/30 px-5 py-3 text-sm font-medium text-cyan-200"
                      href={landingPath}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Ver landing
                    </a>
                  ) : null}
                </div>

                {errorMessage && <p className="text-sm text-rose-300">{errorMessage}</p>}
                {successMessage && <p className="text-sm text-emerald-300">{successMessage}</p>}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Preview en vivo</p>
                  <h2 className="mt-2 text-2xl font-semibold">{formData.name || "Nombre de la modelo"}</h2>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em] ${
                  formData.is_online
                    ? "bg-emerald-400/10 text-emerald-200 border border-emerald-400/20"
                    : "bg-slate-700/50 text-slate-300 border border-slate-500/20"
                }`}>
                  {formData.is_online ? "En vivo" : "Offline"}
                </span>
              </div>

              <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/30">
                {formData.hero_image ? (
                  <img alt={formData.name || "Hero"} className="h-[280px] w-full object-cover" src={formData.hero_image} />
                ) : (
                  <div className="flex h-[280px] items-center justify-center bg-slate-900 text-sm text-slate-500">
                    Hero image preview
                  </div>
                )}
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-300">{formData.bio || "La bio aparecera aqui a medida que escribas."}</p>

              <div className="mt-6 grid gap-6">
                <div>
                  <p className="text-sm font-semibold text-white">Galeria publica</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {publicImages.map((image) => (
                      <img key={image.id} alt="Public preview" className="h-32 w-full rounded-2xl object-cover" src={image.image_url} />
                    ))}
                    {!publicImages.length && (
                      <div className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-slate-500">
                        Sin imagenes publicas.
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">Bloque hot</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {hotImages.map((image) => (
                      <div key={image.id} className="relative overflow-hidden rounded-2xl border border-white/10">
                        <img alt="Hot preview" className="h-32 w-full scale-110 object-cover blur-xl" src={image.image_url} />
                        <div className="absolute inset-0 bg-black/35" />
                      </div>
                    ))}
                    {!hotImages.length && (
                      <div className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-slate-500">
                        Sin imagenes hot.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardAppShell>
  );
}
