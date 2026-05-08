import { createFileRoute } from "@tanstack/react-router";
import { Upload } from "lucide-react";
import { PageTitle } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/seller/add")({
  component: () => (
    <>
      <PageTitle title="Add Product" subtitle="List a new item on your storefront" />
      <form onSubmit={(e)=>e.preventDefault()} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6 space-y-4">
          <Field label="Product name" placeholder="Wireless Pro Headphones" />
          <div>
            <label className="text-sm text-slate-300">Description</label>
            <textarea rows={4} placeholder="Describe your product…" className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Price ($)" placeholder="149" />
            <Field label="Stock" placeholder="100" />
            <Field label="SKU" placeholder="SKU-001" />
          </div>
          <Field label="Category" placeholder="Electronics" />
        </div>
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold mb-3">Product image</h3>
            <label className="block aspect-video rounded-xl border-2 border-dashed border-white/10 grid place-items-center cursor-pointer hover:border-cyan-400/40 transition">
              <div className="text-center text-slate-400">
                <Upload className="h-6 w-6 mx-auto" />
                <p className="text-xs mt-2">Click or drag to upload</p>
              </div>
              <input type="file" className="hidden" />
            </label>
          </div>
          <button className="w-full px-5 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30">Publish product</button>
        </div>
      </form>
    </>
  ),
});

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <input {...rest} className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400/50" />
    </div>
  );
}
