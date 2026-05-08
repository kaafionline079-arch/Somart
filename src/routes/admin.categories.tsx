import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { categories } from "@/data/mock";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/admin/categories")({
  component: () => (<>
    <PageTitle title="Categories" subtitle="Organize the marketplace"
      actions={<button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white font-semibold"><Plus className="h-4 w-4"/>Add</button>} />
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {categories.map(c=>(
        <div key={c.name} className="glass rounded-2xl p-5">
          <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center mb-3`}><c.icon className="h-5 w-5 text-white"/></div>
          <p className="font-semibold text-white">{c.name}</p>
          <p className="text-xs text-slate-400">{c.count} products</p>
        </div>
      ))}
    </div>
  </>),
});
