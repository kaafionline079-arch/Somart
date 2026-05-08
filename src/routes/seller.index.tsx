import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";
import { PageTitle, StatCard } from "@/components/dashboard/DashboardShell";
import { products } from "@/data/mock";

export const Route = createFileRoute("/seller/")({ component: SellerHome });

function SellerHome() {
  return (
    <>
      <PageTitle title="Welcome back, AudioMax" subtitle="Here's what's happening with your store today." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Revenue" value="$12,480" change="+18.2% this month" icon={DollarSign} color="from-cyan-400 to-blue-500" />
        <StatCard label="Orders" value="284" change="+34 this week" icon={ShoppingBag} color="from-purple-400 to-pink-500" />
        <StatCard label="Customers" value="1,920" change="+128 new" icon={Users} color="from-emerald-400 to-cyan-500" />
        <StatCard label="Conversion" value="4.6%" change="+0.8% vs last week" icon={TrendingUp} color="from-amber-400 to-orange-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          className="lg:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Sales overview</h3>
          <div className="h-56 flex items-end gap-2">
            {[40,60,45,80,70,95,60,85,72,90,65,88].map((h,i)=>(
              <div key={i} className="flex-1 rounded-lg bg-gradient-to-t from-cyan-500/30 to-purple-500/60 hover:from-cyan-500/60 hover:to-purple-500/90 transition" style={{height: `${h}%`}} />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-xs text-slate-500">{["J","F","M","A","M","J","J","A","S","O","N","D"].map(m=><span key={m}>{m}</span>)}</div>
        </motion.div>
        <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          className="glass rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Top products</h3>
          <div className="space-y-3">
            {products.slice(0,4).map(p=>(
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{p.name}</p>
                  <p className="text-xs text-slate-500">${p.price}</p>
                </div>
                <span className="text-xs text-emerald-400">+{Math.floor(Math.random()*40)+10}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
