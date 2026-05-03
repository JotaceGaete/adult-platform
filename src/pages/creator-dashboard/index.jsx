import React from "react";
import { Link } from "react-router-dom";
import DashboardAppShell from "../../components/ui/DashboardAppShell";
import {
  buildModelLandingPath,
  deleteAdminModel,
  getAdminModels,
} from "../../services/adminModelsService";

export default function CreatorDashboardPage() {
  const [models, setModels] = React.useState([]);

  const loadModels = React.useCallback(() => {
    setModels(getAdminModels());
  }, []);

  React.useEffect(() => {
    loadModels();
  }, [loadModels]);

  const onlineCount = models.filter((model) => model.is_online).length;
  const totalPublicImages = models.reduce((sum, model) => sum + model.publicImageCount, 0);
  const totalHotImages = models.reduce((sum, model) => sum + model.hotImageCount, 0);

  return (
    <DashboardAppShell backgroundColor="#020617">
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Admin models</p>
            <h1 className="mt-3 text-3xl font-semibold">CMS interno de modelos afiliados</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              Este panel ya no funciona como plataforma social. Aqui solo gestionas perfiles afiliados, su copia editorial y sus imagenes publicas o hot.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Modelos</p>
              <p className="mt-2 text-3xl font-semibold">{models.length}</p>
              <p className="mt-1 text-xs text-slate-500">Perfiles editables en este CMS.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">En vivo</p>
              <p className="mt-2 text-3xl font-semibold">{onlineCount}</p>
              <p className="mt-1 text-xs text-slate-500">Modelos marcadas como online.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Imagenes</p>
              <p className="mt-2 text-3xl font-semibold">{totalPublicImages + totalHotImages}</p>
              <p className="mt-1 text-xs text-slate-500">{totalPublicImages} publicas · {totalHotImages} hot.</p>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Listado de modelos</h2>
                <p className="mt-1 text-sm text-slate-400">Edita contenido, revisa estado y abre la landing publica existente.</p>
              </div>
              <Link
                className="inline-flex rounded-full bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950"
                to="/creator/models/new"
              >
                Nuevo modelo
              </Link>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
              <div className="hidden grid-cols-[1.2fr_0.8fr_0.8fr_1fr] gap-4 border-b border-white/10 bg-white/[0.04] px-5 py-4 text-xs uppercase tracking-[0.18em] text-slate-400 md:grid">
                <span>Modelo</span>
                <span>Estado</span>
                <span>Imagenes</span>
                <span>Acciones</span>
              </div>

              <div className="divide-y divide-white/10">
                {models.map((model) => (
                  <article key={model.id} className="grid gap-4 px-5 py-5 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] md:items-center">
                    <div>
                      <p className="text-lg font-semibold">{model.name}</p>
                      <p className="mt-1 text-sm text-slate-400">/{model.slug}</p>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-300">{model.bio || "Sin bio todavia."}</p>
                    </div>

                    <div>
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em] ${
                        model.is_online
                          ? "bg-emerald-400/10 text-emerald-200 border border-emerald-400/20"
                          : "bg-slate-700/50 text-slate-300 border border-slate-500/20"
                      }`}>
                        {model.is_online ? "En vivo" : "Offline"}
                      </span>
                    </div>

                    <div className="text-sm text-slate-300">
                      <p>{model.publicImageCount} publicas</p>
                      <p className="text-slate-500">{model.hotImageCount} hot</p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950"
                        to={`/creator/models/${model.id}`}
                      >
                        Editar
                      </Link>
                      <a
                        className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white"
                        href={buildModelLandingPath(model.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver landing
                      </a>
                      <button
                        className="rounded-full border border-rose-400/20 px-4 py-2 text-sm font-medium text-rose-200"
                        onClick={() => {
                          deleteAdminModel(model.id);
                          loadModels();
                        }}
                        type="button"
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                ))}

                {!models.length && (
                  <div className="px-5 py-10 text-center text-sm text-slate-400">
                    No hay modelos cargadas todavia. Crea la primera para empezar.
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </DashboardAppShell>
  );
}
