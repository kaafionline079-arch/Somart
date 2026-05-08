import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, StatCard } from "@/components/dashboard/DashboardShell";
import { DollarSign, Wallet, TrendingUp, PieChart } from "lucide-react";

export const Route = createFileRoute("/admin/revenue")({
  component: () => (<>
    <PageTitle title="Revenue" subtitle="Cash flow across SoMart" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <StatCard label="Net revenue" value="$248K" icon={DollarSign} change="+22%"/>
      <StatCard label="Payouts" value="$182K" icon={Wallet} change="+18%" color="from-purple-400 to-pink-500"/>
      <StatCard label="Take rate" value="14.5%" icon={TrendingUp} color="from-emerald-400 to-cyan-500"/>
      <StatCard label="Refunds" value="$3.2K" icon={PieChart} color="from-rose-400 to-orange-500"/>
    </div>
  </>),
});
