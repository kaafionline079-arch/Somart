import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin/settings")({
  component: () => (<>
    <PageTitle title="Platform Settings" />
    <div className="glass rounded-2xl p-6 space-y-4 max-w-2xl">
      {["Platform name","Support email","Take rate (%)","Currency"].map((l,i)=>(
        <div key={l}>
          <label className="text-sm text-slate-300">{l}</label>
          <input defaultValue={["SoMart","support@somart.so","14.5","USD"][i]} className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400/50" />
        </div>
      ))}
      <button className="px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold">Save</button>
    </div>
  </>),
});
