import { createFileRoute } from "@tanstack/react-router";
import { Eye, MousePointerClick, ShoppingBag, DollarSign } from "lucide-react";
import { PageTitle, StatCard } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/seller/analytics")({
  component: () => (
    <>
      <PageTitle title="Analytics" subtitle="Your store performance" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Visitors" value="18,420" change="+22%" icon={Eye} />
        <StatCard label="Clicks" value="6,210" change="+14%" icon={MousePointerClick} color="from-purple-400 to-pink-500" />
        <StatCard label="Sales" value="284" change="+34" icon={ShoppingBag} color="from-emerald-400 to-cyan-500" />
        <StatCard label="Revenue" value="$12,480" change="+18%" icon={DollarSign} color="from-amber-400 to-orange-500" />
      </div>
      <div className="glass rounded-2xl p-6 mt-8">
        <h3 className="font-semibold text-white mb-4">Traffic by source</h3>
        <div className="space-y-3">
          {[{l:"Direct",v:42},{l:"Search",v:28},{l:"Social",v:18},{l:"Referral",v:12}].map(b=>(
            <div key={b.l}>
              <div className="flex justify-between text-xs text-slate-400 mb-1"><span>{b.l}</span><span>{b.v}%</span></div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full gradient-primary" style={{width:`${b.v}%`}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  ),
});
