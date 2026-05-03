import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DashboardAppShell from "../../components/ui/DashboardAppShell";
import {
  getCreatorBySlug,
  getPrivatePostsIfSubscribed,
  hasActiveSubscription,
} from "../../services/creatorService";

export default function CreatorGalleryPage() {
  const { slug } = useParams();
  const [creator, setCreator] = useState(null);
  const [posts, setPosts] = useState([]);
  const [subscriptionActive, setSubscriptionActive] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getCreatorBySlug(slug)
      .then(async (creatorResult) => {
        if (!active) return;
        setCreator(creatorResult?.data || null);
        if (!creatorResult?.data?.id) {
          setSubscriptionActive(false);
          setPosts([]);
          setMessage("");
          return;
        }
        const [subscriptionResult, postsResult] = await Promise.all([
          hasActiveSubscription(creatorResult.data.id),
          getPrivatePostsIfSubscribed(creatorResult.data.id),
        ]);
        if (!active) return;
        setSubscriptionActive(subscriptionResult?.data === true);
        setPosts(postsResult?.data || []);
        setMessage(postsResult?.error?.message || "");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <DashboardAppShell backgroundColor="#020617">
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Private area</p>
          <h1 className="mt-3 text-3xl font-semibold">
            {loading ? "Cargando..." : `Contenido privado de ${creator?.displayName || slug}`}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Placeholder para galeria privada, publicaciones premium y reglas de acceso por membresia.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="rounded-full bg-amber-300 px-4 py-2 text-sm font-medium text-slate-950" to={`/creator/model/${slug}`}>
              Volver al perfil publico
            </Link>
            <Link className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white" to="/creator/posts/new">
              Simular nuevo post
            </Link>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Estado de acceso</h2>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
              {subscriptionActive ? "Activo" : "Pendiente"}
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-300">
            {message || "Cuando se integren membresias, aqui se mostrara el contenido desbloqueado."}
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-amber-300">{post.visibility}</p>
                <h3 className="mt-2 text-lg font-medium">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{post.excerpt || post.description || "Sin descripcion."}</p>
              </article>
            ))}
            {!loading && posts.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/15 p-5 text-sm text-slate-400">
                Sin posts privados visibles todavia. Esto es esperado en la fase de aislamiento.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
    </DashboardAppShell>
  );
}
