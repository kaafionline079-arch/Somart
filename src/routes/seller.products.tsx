import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Edit3, Trash2 } from "lucide-react";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { products } from "@/data/mock";

export const Route = createFileRoute("/seller/products")({
  component: () => (
    <>
      <PageTitle title="Products" subtitle="Manage your store inventory"
        actions={<Link to="/seller/add" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white font-semibold"><Plus className="h-4 w-4"/> Add Product</Link>} />
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-white/5">
            <tr>{["Product","Price","Stock","Status",""].map(h=><th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {products.map(p=>(
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-5 py-3"><div className="flex items-center gap-3"><img src={p.image} className="h-10 w-10 rounded-lg object-cover" /><span className="font-medium text-white">{p.name}</span></div></td>
                <td className="px-5 py-3 gradient-text font-semibold">${p.price}</td>
                <td className="px-5 py-3 text-slate-300">{Math.floor(Math.random()*200)+10}</td>
                <td className="px-5 py-3"><span className="px-2.5 py-1 text-xs rounded-full bg-emerald-400/10 text-emerald-300">Active</span></td>
                <td className="px-5 py-3 text-right">
                  <button className="p-2 text-slate-400 hover:text-cyan-300"><Edit3 className="h-4 w-4"/></button>
                  <button className="p-2 text-slate-400 hover:text-rose-400"><Trash2 className="h-4 w-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  ),
});
