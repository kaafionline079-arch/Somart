import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/marketing/ProductCard";
import { products, categories } from "@/data/mock";

export const Route = createFileRoute("/_marketing/products")({
  head: () => ({ meta: [{ title: "Products — SoMart" }] }),
  component: ProductsPage,
});

function ProductsPage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState("All");
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">All <span className="gradient-text">Products</span></h1>
          <p className="mt-2 text-slate-400">{filtered.length} products available</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search…"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50" />
          </div>
          <button className="h-11 w-11 grid place-items-center rounded-xl glass hover:border-cyan-400/40 transition">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-thin">
        {["All", ...categories.map(c => c.name)].map((c) => (
          <button key={c} onClick={()=>setActive(c)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition ${active===c ? "gradient-primary text-white shadow-lg shadow-cyan-500/30" : "glass text-slate-300 hover:border-cyan-400/40"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </div>
  );
}
