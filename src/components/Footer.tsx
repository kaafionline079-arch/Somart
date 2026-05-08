import { Link } from "@tanstack/react-router";
import { Github, Twitter, Instagram, Facebook, Mail } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const cols = [
    { title: "Marketplace", links: [["Products","/products"],["Categories","/categories"],["Top Stores","/products"],["Deals","/products"]] },
    { title: "Sellers",     links: [["Become a Seller","/register"],["Seller Dashboard","/seller"],["Pricing","/#pricing"],["Resources","/about"]] },
    { title: "Company",     links: [["About","/about"],["Contact","/contact"],["Careers","/about"],["Press","/about"]] },
    { title: "Support",     links: [["Help Center","/contact"],["Privacy","/about"],["Terms","/about"],["Status","/about"]] },
  ] as const;
  return (
    <footer className="relative mt-32">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-slate-400 max-w-xs">
              Somalia's modern digital marketplace. Discover, sell and grow with a platform built for the next generation.
            </p>
            <div className="flex gap-2">
              {[Twitter, Instagram, Facebook, Github, Mail].map((I, i) => (
                <a key={i} href="#" className="h-9 w-9 grid place-items-center rounded-lg glass hover:glow-cyan hover:border-cyan-400/40 transition">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to as string} className="text-sm text-slate-400 hover:text-cyan-300 transition">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SoMart. All rights reserved.</p>
          <p>Made with care in Mogadishu · Powered by SoMart Cloud</p>
        </div>
      </div>
    </footer>
  );
}
