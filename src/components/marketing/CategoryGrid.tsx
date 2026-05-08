import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { categories } from "@/data/mock";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((c, i) => (
        <motion.div
          key={c.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
        >
          <Link to="/products" className="group relative block glass rounded-2xl p-6 h-full overflow-hidden hover:border-cyan-400/40 transition">
            <div className={`absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl group-hover:opacity-40 transition`} />
            <div className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center mb-4 shadow-lg`}>
              <c.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-white">{c.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{c.count.toLocaleString()} products</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
