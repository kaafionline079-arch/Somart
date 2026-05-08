import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Star, ShoppingCart } from "lucide-react";

type Product = {
  id: string; name: string; price: number; oldPrice?: number;
  rating: number; reviews: number; store: string; image: string; badge?: string;
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -6 }}
      className="group glass rounded-2xl overflow-hidden hover:border-cyan-400/40 hover:shadow-[0_20px_60px_-20px_rgba(6,182,212,0.4)] transition-all"
    >
      <Link to="/products/$id" params={{ id: product.id }} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-900">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold rounded-full gradient-primary text-white shadow-lg">
              {product.badge}
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="absolute top-3 right-3 h-8 w-8 grid place-items-center rounded-full glass-strong text-slate-200 hover:text-rose-400 transition"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4 space-y-2">
          <p className="text-xs text-cyan-300/80">{product.store}</p>
          <h3 className="font-semibold text-white line-clamp-1">{product.name}</h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-slate-200 font-medium">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold gradient-text">${product.price}</span>
              {product.oldPrice && <span className="text-xs text-slate-500 line-through">${product.oldPrice}</span>}
            </div>
            <button
              onClick={(e) => { e.preventDefault(); }}
              className="h-9 w-9 grid place-items-center rounded-xl gradient-primary text-white opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition"
              aria-label="Add to cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
