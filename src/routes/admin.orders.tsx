import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin/orders")({
  component: () => {
    const rows = Array.from({length:10}).map((_,i)=>({
      id:`SM-${2000+i}`, buyer:["Amina","Yusuf","Khadija","Hamza"][i%4],
      seller:["AudioMax","TechHub","StreetStep","Nomad"][i%4],
      total:[89,129,249,59,159,99,189,79,329,149][i],
      status:["Paid","Shipped","Refunded","Delivered"][i%4]
    }));
    return (<>
      <PageTitle title="Orders" subtitle="Platform-wide order activity" />
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-white/5"><tr>{["Order","Buyer","Seller","Total","Status"].map(h=><th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map(r=>(
              <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-5 py-3 font-medium text-white">{r.id}</td>
                <td className="px-5 py-3 text-slate-300">{r.buyer}</td>
                <td className="px-5 py-3 text-cyan-300">{r.seller}</td>
                <td className="px-5 py-3 gradient-text font-semibold">${r.total}</td>
                <td className="px-5 py-3"><span className="px-2.5 py-1 text-xs rounded-full bg-cyan-400/10 text-cyan-300">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>);
  },
});
