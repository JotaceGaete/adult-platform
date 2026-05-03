import React from "react";
import DashboardAppShell from "../../components/ui/DashboardAppShell";

export default function CreatorSubscribersPage() {
  return (
    <DashboardAppShell backgroundColor="#020617">
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300">Creator subscribers</p>
            <h1 className="mt-3 text-3xl font-semibold">Fans y suscriptores</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Placeholder para listar fans activos, accesos vigentes y futuras membresías del perfil.
            </p>
          </section>
        </div>
      </div>
    </DashboardAppShell>
  );
}
