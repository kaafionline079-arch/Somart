import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { plans } from "@/data/mock";

export const Route = createFileRoute("/seller/subscription")({
  component: () => (
    <>
      <PageTitle title="Subscription" subtitle="Choose the plan that fits your business" />
      <div className="grid md:grid-cols-3 gap-5">
        {plans.map(p=>(
          <div key={p.name} className={`rounded-3xl p-7 ${p.highlight ? "neon-border glow-cyan" : "glass"}`}>
            <h3 className="text-xl font-semibold text-white">{p.name}</h3>
            <p className="text-sm text-slate-400">{p.tagline}</p>
            <div className="mt-4 flex items-baseline gap-1"><span className="text-4xl font-bold gradient-text">${p.price}</span><span className="text-slate-500">/mo</span></div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {p.features.map(f=>(<li key={f} className="flex gap-2 text-slate-300"><Check className="h-4 w-4 text-cyan-300 mt-0.5"/>{f}</li>))}
            </ul>
            <button className={`mt-6 w-full px-5 py-2.5 rounded-xl font-semibold ${p.highlight ? "gradient-primary text-white" : "glass-strong text-white hover:border-cyan-400/40"}`}>
              {p.highlight ? "Current plan" : "Upgrade"}
            </button>
          </div>
        ))}
      </div>
    </>
  ),
});
