import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-purple-500/20 blur-[140px]" />
      <div className="absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}
        className="relative w-full max-w-md glass-strong rounded-3xl p-8 elegant">
        <div className="flex justify-center mb-6"><Logo /></div>
        <h1 className="text-3xl font-bold text-center tracking-tight">{title}</h1>
        <p className="text-sm text-slate-400 text-center mt-1">{subtitle}</p>
        <div className="mt-8 space-y-4">{children}</div>
        <p className="mt-6 text-center text-sm text-slate-400">{footer}</p>
        <Link to="/" className="block text-center mt-3 text-xs text-slate-500 hover:text-cyan-300">← Back to home</Link>
      </motion.div>
    </div>
  );
}
