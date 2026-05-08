import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Lock, User } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — SoMart" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <AuthShell title="Create your account" subtitle="Join thousands shopping and selling on SoMart"
      footer={<>Already have an account? <Link to="/login" className="text-cyan-300 hover:underline">Sign in</Link></>}>
      <form onSubmit={(e)=>e.preventDefault()} className="space-y-4">
        <Input icon={User} placeholder="Full name" />
        <Input icon={Mail} type="email" placeholder="Email address" />
        <Input icon={Lock} type="password" placeholder="Password" />
        <label className="flex items-start gap-2 text-xs text-slate-400">
          <input type="checkbox" className="mt-0.5 accent-cyan-400" />
          I agree to the <a className="text-cyan-300 hover:underline">Terms</a> and <a className="text-cyan-300 hover:underline">Privacy Policy</a>.
        </label>
        <button className="w-full px-5 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition">Create account</button>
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
