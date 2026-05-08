import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <>
      <PageTitle title="Profile" subtitle="Manage your personal information" />
      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="glass rounded-2xl p-6 text-center">
          <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 grid place-items-center text-3xl font-bold text-white">A</div>
          <h3 className="mt-4 font-semibold text-white">Amina Hassan</h3>
          <p className="text-sm text-slate-400">amina@somart.so</p>
          <button className="mt-5 px-4 py-2 rounded-xl glass-strong text-sm hover:border-cyan-400/40">Change avatar</button>
        </motion.div>
        <div className="lg:col-span-2 glass rounded-2xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="First name" value="Amina" />
            <Field label="Last name" value="Hassan" />
            <Field label="Email" value="amina@somart.so" />
            <Field label="Phone" value="+252 61 000 0000" />
          </div>
          <Field label="Address" value="Mogadishu, Somalia" />
          <button className="px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold">Save changes</button>
        </div>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-xs text-slate-400">{label}</label>
      <input defaultValue={value} className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400/50" />
    </div>
  );
}
