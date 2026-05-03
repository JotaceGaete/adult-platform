import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DashboardAppShell from "../../components/ui/DashboardAppShell";
import { getCreatorBySlug, getCreatorMediaPublicUrl, getPublicPosts } from "../../services/creatorService";

export default function CreatorProfilePage() {
  const { slug } = useParams();
  const [creator, setCreator] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    let active = true;

    getCreatorBySlug(slug)
      .then(async (creatorResult) => {
        if (!active) return;
        setCreator(creatorResult?.data || null);
        if (!creatorResult?.data?.id) {
          setPosts([]);
          return;
        }
        const postsResult = await getPublicPosts(creatorResult.data.id);
        if (!active) return;
        setPosts(postsResult?.data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!selectedPost) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedPost(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPost]);

  if (!loading && !creator) {
    return (
      <DashboardAppShell backgroundColor="#020617">
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-3xl font-semibold">Perfil no encontrado</h1>
          <p className="mt-3 text-sm text-slate-300">Todavia no existe un creador configurado para el slug "{slug}".</p>
        </div>
      </div>
      </DashboardAppShell>
    );
  }

  return (
    <DashboardAppShell backgroundColor="#020617">
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 via-slate-900 to-slate-950 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-200">Public profile</p>
          <h1 className="mt-3 text-4xl font-semibold">{loading ? "Cargando perfil..." : creator?.displayName}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">{creator?.bio}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950" to={`/creator/model/${slug}/private`}>
              Ver area privada
            </Link>
            <Link className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white" to="/creator/dashboard">
              Ir al dashboard
            </Link>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Posts publicos</h2>
            <span className="text-sm text-slate-400">{posts.length} disponibles</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                {post.coverPath && (
                  <button
                    type="button"
                    onClick={() => {
                      if (post.coverPath) setSelectedPost(post);
                    }}
                    className="mb-4 block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 text-left"
                  >
                    <img
                      src={getCreatorMediaPublicUrl(post.coverPath)}
                      alt={post.title}
                      className="h-56 w-full object-cover"
                    />
                  </button>
                )}
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-300">{post.visibility}</p>
                <h3 className="mt-2 text-lg font-medium">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{post.excerpt || post.description || "Sin descripcion."}</p>
              </article>
            ))}
            {!loading && posts.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/15 p-5 text-sm text-slate-400">
                Aun no hay posts publicos cargados para este creador.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
    {selectedPost?.coverPath && (
      <div
        className="fixed inset-0 z-[160] flex items-center justify-center bg-black/80 px-4 py-6"
        onClick={() => setSelectedPost(null)}
      >
        <div
          role="dialog"
          aria-modal="true"
          className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            aria-label="Cerrar imagen"
            className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-3 py-2 text-sm font-medium text-white transition hover:bg-black/80"
          >
            Cerrar
          </button>
          <div className="flex max-h-[90vh] flex-col">
            <div className="bg-black">
              <img
                src={getCreatorMediaPublicUrl(selectedPost.coverPath)}
                alt={selectedPost.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            {(selectedPost.title || selectedPost.description) && (
              <div className="border-t border-white/10 px-6 py-5 text-white">
                {selectedPost.title && <h3 className="text-xl font-semibold">{selectedPost.title}</h3>}
                {selectedPost.description && (
                  <p className="mt-2 text-sm leading-6 text-slate-300">{selectedPost.description}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )}
    </DashboardAppShell>
  );
}
