import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star, Heart, ShoppingCart, ShieldCheck, Truck, RefreshCw, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/mock";

export const Route = createFileRoute("/_marketing/products/$id")({
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-32 text-center">
      <h1 className="text-4xl font-bold gradient-text">Product not found</h1>
      <Link to="/products" className="mt-6 inline-flex px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold">Back to products</Link>
    </div>
  ),
  loader: ({ params }) => {
    const p = products.find(x => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
});

function ProductDetail() {
  const p = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div initial={{opacity:0,scale:0.96}} animate={{opacity:1,scale:1}}
          className="glass rounded-3xl overflow-hidden aspect-square">
          <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
        </motion.div>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="space-y-5">
          <p className="text-cyan-300 text-sm">{p.store}</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{p.name}</h1>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{p.rating}</span>
            <span className="text-slate-500">·</span>
            <span>{p.reviews} reviews</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-bold gradient-text">${p.price}</span>
            {p.oldPrice && <span className="text-xl text-slate-500 line-through">${p.oldPrice}</span>}
          </div>
          <p className="text-slate-400">Premium-quality product, hand-picked by SoMart's curation team. Backed by buyer protection and fast nationwide delivery.</p>

          <div className="flex items-center gap-3">
            <div className="flex items-center glass rounded-xl">
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="h-11 w-11 grid place-items-center text-slate-300 hover:text-white"><Minus className="h-4 w-4"/></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} className="h-11 w-11 grid place-items-center text-slate-300 hover:text-white"><Plus className="h-4 w-4"/></button>
            </div>
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition">
              <ShoppingCart className="h-4 w-4"/> Add to Cart
            </button>
            <button className="h-12 w-12 grid place-items-center rounded-xl glass hover:text-rose-400 hover:border-rose-400/30 transition"><Heart className="h-5 w-5"/></button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4">
            {[{i:Truck,l:"Free shipping"},{i:ShieldCheck,l:"Secure checkout"},{i:RefreshCw,l:"30-day returns"}].map((b,i)=>(
              <div key={i} className="glass rounded-xl p-3 text-center">
                <b.i className="h-5 w-5 mx-auto text-cyan-300" />
                <p className="text-xs text-slate-400 mt-1.5">{b.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
