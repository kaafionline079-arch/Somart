import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { Bell, Package, Tag, Star } from "lucide-react";

export const Route = createFileRoute("/dashboard/notifications")({ component: Notifications });

const items = [
  { i: Package, t: "Your order SM-1039 has shipped", d: "2h ago", c: "from-cyan-400 to-blue-500" },
  { i: Tag, t: "Flash sale on AudioMax — up to 40% off", d: "Today", c: "from-purple-400 to-pink-500" },
  { i: Star, t: "Leave a review for your last purchase", d: "Yesterday", c: "from-amber-400 to-orange-500" },
  { i: Bell, t: "Welcome to SoMart — get 10% off your first order", d: "3 days ago", c: "from-emerald-400 to-cyan-500" },
];

function Notifications() {
  return (
    <>
      <PageTitle title="Notifications" />
      <div className="glass rounded-2xl divide-y divide-white/5">
        {items.map((n,i)=>(
          <div key={i} className="flex items-start gap-4 p-5 hover:bg-white/[0.02] transition">
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${n.c} grid place-items-center shrink-0`}><n.i className="h-5 w-5 text-white"/></div>
            <div className="flex-1"><p className="text-sm text-white">{n.t}</p><p className="text-xs text-slate-500 mt-0.5">{n.d}</p></div>
          </div>
        ))}
      </div>
    </>
  );
}
