import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/dashboard/orders")({ component: Orders });

const orders = [
  { id: "SM-1042", date: "May 6, 2026", total: 248, status: "Delivered" },
  { id: "SM-1039", date: "May 1, 2026", total: 89, status: "Shipped" },
  { id: "SM-1031", date: "Apr 24, 2026", total: 612, status: "Processing" },
  { id: "SM-1019", date: "Apr 11, 2026", total: 129, status: "Delivered" },
];

function Orders() {
  return (
    <>
      <PageTitle title="My Orders" subtitle="Track and manage your purchases" />
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-white/5">
            <tr>{["Order","Date","Total","Status",""].map(h=><th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {orders.map(o=>(
              <tr key={o.id} className="border-b border-white/5 hover:bg-white/[0.02] transition">
                <td className="px-5 py-4 font-medium text-white">{o.id}</td>
                <td className="px-5 py-4 text-slate-400">{o.date}</td>
                <td className="px-5 py-4 font-semibold gradient-text">${o.total}</td>
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 text-xs rounded-full ${
                    o.status==="Delivered" ? "bg-emerald-400/10 text-emerald-300" :
                    o.status==="Shipped" ? "bg-cyan-400/10 text-cyan-300" : "bg-amber-400/10 text-amber-300"
                  }`}>{o.status}</span>
                </td>
                <td className="px-5 py-4 text-right"><button className="text-cyan-300 hover:underline text-xs">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
