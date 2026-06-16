import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — SoMart" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      if (rememberMe) {
        localStorage.setItem("rememberEmail", email);
      }
      navigate({ to: "/" });
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your SoMart account"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="text-cyan-300 hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-xl text-sm">
            {error}
          </div>
        )}
        <Input
          icon={Mail}
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          icon={Lock}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-slate-400">
            <input
              type="checkbox"
              className="accent-cyan-400"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <a href="#" className="text-cyan-300 hover:underline">
            Forgot password?
          </a>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-5 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex-1 h-px bg-white/10" />
          or
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <button
          type="button"
          className="w-full px-5 py-3 rounded-xl glass text-white font-semibold hover:border-cyan-400/40 transition"
        >
          Continue with Google
        </button>
      </form>
    </AuthShell>
  );
}

function Input({
  icon: Icon,
  ...rest
}: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
      <input
        {...rest}
        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-3 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition"
      />
    </div>
  );
}
