import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin/users")({
  component: () => {
    const users = Array.from({length:8}).map((_,i)=>({
      name:["Amina","Yusuf","Khadija","Hamza","Fatima","Ali","Nasra","Mohamed"][i],
      email:`user${i+1}@somart.so`, joined:`May ${i+1}, 2026`, status:i%3===0?"VIP":"Active"
    }));
    return (<>
      <PageTitle title="Users" subtitle="Manage platform accounts" />
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-white/5"><tr>{["Name","Email","Joined","Status",""].map(h=><th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {users.map(u=>(
              <tr key={u.email} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-5 py-3 flex items-center gap-3"><div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500"/><span className="text-white font-medium">{u.name}</span></td>
                <td className="px-5 py-3 text-slate-400">{u.email}</td>
                <td className="px-5 py-3 text-slate-400">{u.joined}</td>
                <td className="px-5 py-3"><span className={`px-2.5 py-1 text-xs rounded-full ${u.status==="VIP"?"bg-purple-400/10 text-purple-300":"bg-emerald-400/10 text-emerald-300"}`}>{u.status}</span></td>
                <td className="px-5 py-3 text-right"><button className="text-cyan-300 text-xs hover:underline">Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>);
  },
});
