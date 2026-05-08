import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { LucideIcon, Bell, Search, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";

export type NavItem = { to: string; label: string; icon: LucideIcon };

export function DashboardShell({
  title, nav,
}: { title: string; nav: NavItem[] }) {
  const { location } = useRouterState();
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/5 bg-slate-950/60 backdrop-blur-xl">
        <div className="px-6 py-5 border-b border-white/5"><Logo /></div>
        <div className="px-3 py-2">
          <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-slate-500">{title}</p>
        </div>
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto scrollbar-thin">
          {nav.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link key={item.to} to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition relative ${
                  active ? "text-white bg-white/5" : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}>
                {active && <motion.span layoutId="active-pill" className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/20" />}
                <item.icon className="relative h-4 w-4" />
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/5">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5">
            <LogOut className="h-4 w-4" /> Back to site
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 px-6 h-16 flex items-center gap-4 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input placeholder="Search…" className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50" />
          </div>
          <button className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          </button>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500" />
        </header>
        <main className="flex-1 p-6 lg:p-8">
          <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.4}}>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export function StatCard({ label, value, change, icon: Icon, color = "from-cyan-400 to-blue-500" }: {
  label: string; value: string; change?: string; icon: LucideIcon; color?: string;
}) {
  return (
    <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
      className="glass rounded-2xl p-5 hover:border-cyan-400/30 transition">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">{label}</p>
        <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${color} grid place-items-center`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold gradient-text">{value}</p>
      {change && <p className="mt-1 text-xs text-emerald-400">{change}</p>}
    </motion.div>
  );
}

export function PageTitle({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}
