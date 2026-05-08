import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Counter } from "./Counter";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-20 -right-32 h-[28rem] w-[28rem] rounded-full bg-purple-500/20 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/15 blur-[120px]" />

      {/* floating shapes */}
      <motion.div className="absolute top-32 right-[12%] h-16 w-16 rounded-2xl gradient-primary opacity-30 blur-sm" animate={{ y: [0, -20, 0], rotate: [0, 12, 0] }} transition={{ duration: 7, repeat: Infinity }} />
      <motion.div className="absolute bottom-20 left-[10%] h-10 w-10 rounded-full bg-cyan-400/40 blur-sm" animate={{ y: [0, 18, 0] }} transition={{ duration: 5, repeat: Infinity }} />
      <motion.div className="absolute top-1/2 left-[6%] h-6 w-6 rounded-md bg-purple-400/40" animate={{ y: [0, -14, 0], rotate: [0, 45, 0] }} transition={{ duration: 6, repeat: Infinity }} />

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mx-auto w-fit px-4 py-1.5 rounded-full glass text-sm text-slate-300"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          Somalia's #1 Modern Marketplace · Now Live
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-center text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]"
        >
          <span className="block">Shop. Sell.</span>
          <span className="block gradient-text mt-1">Grow.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 mx-auto max-w-2xl text-center text-lg md:text-xl text-slate-400"
        >
          Somalia's modern digital marketplace platform. Discover thousands of products,
          launch your store in minutes, and reach millions of buyers nationwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/products" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-105 transition">
            Start Shopping
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
          </Link>
          <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass-strong text-white font-semibold hover:border-cyan-400/40 transition">
            Sell on SoMart
          </Link>
        </motion.div>

        {/* stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { v: 25000, s: "+", l: "Active Buyers" },
            { v: 1200, s: "+", l: "Verified Sellers" },
            { v: 48000, s: "+", l: "Products Listed" },
            { v: 99, s: "%", l: "Uptime" },
          ].map((s) => (
            <div key={s.l} className="glass rounded-2xl p-5 text-center">
              <div className="text-3xl font-bold gradient-text">
                <Counter value={s.v} suffix={s.s} />
              </div>
              <div className="mt-1 text-xs text-slate-400">{s.l}</div>
            </div>
          ))}
        </motion.div>

        <div className="mt-14 flex flex-wrap justify-center gap-6 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-cyan-400" /> Secure Payments</span>
          <span className="inline-flex items-center gap-1.5"><Zap className="h-4 w-4 text-purple-400" /> Lightning Fast</span>
          <span className="inline-flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-blue-400" /> Trusted Sellers</span>
        </div>
      </div>
    </section>
  );
}
