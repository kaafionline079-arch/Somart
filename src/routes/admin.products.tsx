import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { products } from "@/data/mock";

export const Route = createFileRoute("/admin/products")({
  component: () => (<>
    <PageTitle title="Products" subtitle="Across all stores" />
    <div className="glass rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="text-left text-slate-400 border-b border-white/5"><tr>{["Product","Store","Price","Reviews"].map(h=><th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>
          {products.map(p=>(
            <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="px-5 py-3 flex items-center gap-3"><img src={p.image} className="h-10 w-10 rounded-lg object-cover"/><span className="font-medium text-white">{p.name}</span></td>
              <td className="px-5 py-3 text-cyan-300">{p.store}</td>
              <td className="px-5 py-3 gradient-text font-semibold">${p.price}</td>
              <td className="px-5 py-3 text-slate-400">{p.reviews}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>),
});
