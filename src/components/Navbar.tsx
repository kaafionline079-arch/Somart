import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Search, ShoppingCart, Heart, Bell, Menu, X, User, LogOut } from "lucide-react";
import { Logo } from "./Logo";
import useAuth from "@/hooks/useAuth";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className={`glass-strong rounded-2xl px-4 sm:px-6 py-3 flex items-center gap-6 transition-all ${scrolled ? "elegant" : ""}`}>
          <Logo />

          <nav className="hidden lg:flex items-center gap-1 ml-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-white bg-white/5" }}
                inactiveProps={{ className: "text-slate-400 hover:text-white" }}
                className="px-3 py-2 text-sm font-medium rounded-lg transition hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex flex-1 max-w-sm relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              placeholder="Search products, stores…"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 focus:bg-white/[0.07] transition"
            />
          </div>

          <div className="flex items-center gap-1 md:gap-2 ml-auto md:ml-0">
            {isAuthenticated && (
              <>
                <IconBtn to="/dashboard/notifications" icon={Bell} badge={3} />
                <IconBtn to="/dashboard/wishlist" icon={Heart} />
                <IconBtn to="/dashboard/orders" icon={ShoppingCart} badge={2} />
              </>
            )}
            
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white rounded-lg hover:bg-white/5 transition"
                >
                  <div className="w-6 h-6 rounded-full bg-cyan-500/30 flex items-center justify-center">
                    <span className="text-xs font-semibold">{user?.fullName?.charAt(0) || 'U'}</span>
                  </div>
                  {user?.fullName || 'User'}
                </button>
                
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute top-full right-0 mt-2 w-48 glass-strong rounded-xl p-2 shadow-xl"
                    >
                      <Link
                        to="/dashboard/profile"
                        className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition"
                      >
                        Profile
                      </Link>
                      <Link
                        to="/dashboard/settings"
                        className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 rounded-lg transition flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white rounded-lg hover:bg-white/5 transition"
                >
                  <User className="h-4 w-4" /> Login
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:inline-flex relative items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-xl gradient-primary hover:scale-[1.03] transition shadow-lg shadow-cyan-500/20"
                >
                  Get Started
                </Link>
              </>
            )}
            
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-slate-200"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
            >
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-lg text-slate-200 hover:bg-white/5"
                >
                  {l.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Link to="/login" className="px-3 py-2 text-center rounded-lg border border-white/10 text-slate-200">
                  Login
                </Link>
                <Link to="/register" className="px-3 py-2 text-center rounded-lg gradient-primary text-white font-semibold">
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function IconBtn({ to, icon: Icon, badge }: { to: string; icon: typeof Bell; badge?: number }) {
  return (
    <Link
      to={to}
      className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition"
    >
      <Icon className="h-5 w-5" />
      {badge ? (
        <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 grid place-items-center text-[10px] font-bold text-white rounded-full bg-gradient-to-br from-cyan-400 to-purple-500">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}
