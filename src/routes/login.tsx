import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Lock } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — SoMart" }] }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your SoMart account"
      footer={<>Don't have an account? <Link to="/register" className="text-cyan-300 hover:underline">Create one</Link></>}>
      <form onSubmit={(e)=>e.preventDefault()} className="space-y-4">
        <Input icon={Mail} type="email" placeholder="Email address" />
        <Input icon={Lock} type="password" placeholder="Password" />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-slate-400"><input type="checkbox" className="accent-cyan-400"/> Remember me</label>
          <a href="#" className="text-cyan-300 hover:underline">Forgot password?</a>
        </div>
        <button className="w-full px-5 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition">Sign in</button>
        <div className="flex items-center gap-3 text-xs text-slate-500"><div className="flex-1 h-px bg-white/10"/>or<div className="flex-1 h-px bg-white/10"/></div>
        <button className="w-full px-5 py-3 rounded-xl glass text-white font-semibold hover:border-cyan-400/40 transition">Continue with Google</button>
      </form>
    </AuthShell>
  );
}

function Input({ icon: Icon, ...rest }: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
      <input {...rest} className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-3 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition" />
    </div>
  );
}
