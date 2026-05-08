import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/seller/settings")({
  component: () => (
    <>
      <PageTitle title="Store Settings" subtitle="Customize your storefront" />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6 space-y-4">
          <Field label="Store name" value="AudioMax" />
          <Field label="Tagline" value="Premium audio gear" />
          <div>
            <label className="text-sm text-slate-300">About your store</label>
            <textarea rows={4} defaultValue="We sell premium audio products for music lovers." className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Email" value="hello@audiomax.so" />
            <Field label="Phone" value="+252 61 222 3344" />
          </div>
          <button className="px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold">Save</button>
        </div>
        <div className="glass rounded-2xl p-6 space-y-3">
          <h3 className="font-semibold text-white">Branding</h3>
          <div className="aspect-video rounded-xl bg-gradient-to-br from-cyan-500/30 to-purple-500/30 grid place-items-center text-white font-bold">AudioMax</div>
          <button className="w-full px-4 py-2 rounded-xl glass-strong text-sm hover:border-cyan-400/40">Change banner</button>
        </div>
      </div>
    </>
  ),
});

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <input defaultValue={value} className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400/50" />
    </div>
  );
}
