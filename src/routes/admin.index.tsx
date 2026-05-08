import { createFileRoute } from "@tanstack/react-router";
import { Users, Store, Package, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { PageTitle, StatCard } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin/")({
  component: () => (
    <>
      <PageTitle title="Platform overview" subtitle="The pulse of SoMart at a glance" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Users" value="25,420" change="+1,240 this month" icon={Users} />
        <StatCard label="Sellers" value="1,284" change="+86" icon={Store} color="from-purple-400 to-pink-500" />
        <StatCard label="Products" value="48,910" change="+2,100" icon={Package} color="from-emerald-400 to-cyan-500" />
        <StatCard label="GMV" value="$1.42M" change="+24%" icon={DollarSign} color="from-amber-400 to-orange-500" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Revenue (12 months)</h3>
          <div className="h-56 flex items-end gap-2">
            {[20,35,28,45,52,48,68,72,65,80,76,92].map((h,i)=>(
              <div key={i} className="flex-1 rounded-lg bg-gradient-to-t from-cyan-500/40 to-purple-500/70" style={{height:`${h}%`}} />
            ))}
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">New signups (weekly)</h3>
          <div className="h-56 grid grid-cols-7 items-end gap-3">
            {[30,55,42,70,58,82,90].map((h,i)=>(
              <div key={i} className="rounded-lg bg-gradient-to-t from-purple-500/40 to-cyan-500/70" style={{height:`${h}%`}} />
            ))}
          </div>
        </motion.div>
      </div>
    </>
  ),
});
