import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, User } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — SoMart" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert("You must agree to the terms and privacy policy");
      return;
    }
    try {
      await register(email, password, fullName);
      navigate({ to: "/" });
    } catch (err) {
      console.error("Register error:", err);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join thousands shopping and selling on SoMart"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-300 hover:underline">
            Sign in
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
          icon={User}
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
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
        <label className="flex items-start gap-2 text-xs text-slate-400">
          <input
            type="checkbox"
            className="mt-0.5 accent-cyan-400"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
          />
          I agree to the{" "}
          <a className="text-cyan-300 hover:underline" href="#">
            Terms
          </a>{" "}
          and{" "}
          <a className="text-cyan-300 hover:underline" href="#">
            Privacy Policy
          </a>
          .
        </label>
        <button
          type="submit"
          disabled={isLoading || !agreeTerms}
          className="w-full px-5 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating account..." : "Create account"}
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
