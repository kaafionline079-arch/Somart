import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { stores } from "@/data/mock";

export const Route = createFileRoute("/admin/sellers")({
  component: () => (<>
    <PageTitle title="Sellers" subtitle="Approve, monitor and manage stores" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {stores.map(s=>(
        <div key={s.name} className="glass rounded-2xl overflow-hidden">
          <div className="aspect-video"><img src={s.image} className="h-full w-full object-cover"/></div>
          <div className="p-4">
            <div className="flex items-center justify-between"><h3 className="font-semibold text-white">{s.name}</h3><span className="text-xs px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-300">Verified</span></div>
            <p className="text-xs text-slate-400 mt-1">{s.category} · {s.products} products</p>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 px-3 py-1.5 rounded-lg gradient-primary text-white text-xs font-semibold">View</button>
              <button className="flex-1 px-3 py-1.5 rounded-lg glass-strong text-xs">Suspend</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </>),
});
