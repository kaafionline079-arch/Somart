import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, StatCard } from "@/components/dashboard/DashboardShell";
import { Activity, Users, ShoppingBag, Globe } from "lucide-react";

export const Route = createFileRoute("/admin/analytics")({
  component: () => (<>
    <PageTitle title="Analytics" subtitle="Platform-wide insights" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <StatCard label="Active sessions" value="2,418" icon={Activity} change="+12%" />
      <StatCard label="DAU" value="12,930" icon={Users} change="+8%" color="from-purple-400 to-pink-500"/>
      <StatCard label="Conversions" value="3,240" icon={ShoppingBag} change="+18%" color="from-emerald-400 to-cyan-500"/>
      <StatCard label="Countries" value="12" icon={Globe} color="from-amber-400 to-orange-500"/>
    </div>
  </>),
});
