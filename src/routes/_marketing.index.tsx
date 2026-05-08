import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star, Check, ArrowRight, Truck, ShieldCheck, RefreshCw, Headphones } from "lucide-react";
import { Hero } from "@/components/marketing/Hero";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { CategoryGrid } from "@/components/marketing/CategoryGrid";
import { ProductCard } from "@/components/marketing/ProductCard";
import { products, stores, testimonials, plans } from "@/data/mock";

export const Route = createFileRoute("/_marketing/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Featured" title="Trending Right Now" description="Hand-picked products loved by thousands of buyers across Somalia." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <div className="mt-12 text-center">
          <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-strong text-white font-semibold hover:border-cyan-400/40 transition">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Explore" title="Popular Categories" description="From electronics to fashion — find what you love." />
        <CategoryGrid />
      </section>

      {/* Top Stores */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Top Sellers" title="Trusted Stores" description="Verified merchants delivering quality every day." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stores.map((s, i) => (
            <motion.div key={s.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group glass rounded-2xl overflow-hidden hover:border-purple-400/40 transition">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">{s.name}</h3>
                  <span className="inline-flex items-center gap-1 text-xs text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {s.rating}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{s.category} · {s.products} products</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Why SoMart" title="Built for the next generation" description="A platform engineered for speed, trust and growth." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Truck, title: "Fast Delivery", desc: "Nationwide shipping with real-time tracking." },
            { icon: ShieldCheck, title: "Secure Payments", desc: "Bank-grade encryption and buyer protection." },
            { icon: RefreshCw, title: "Easy Returns", desc: "30-day hassle-free return policy." },
            { icon: Headphones, title: "24/7 Support", desc: "Real humans ready to help — anytime." },
          ].map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-6 hover:glow-cyan hover:border-cyan-400/40 transition">
              <div className="h-12 w-12 rounded-xl gradient-primary grid place-items-center mb-4">
                <f.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400 mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Loved by" title="Real stories from our community" />
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-6 hover:border-purple-400/30 transition">
              <div className="flex gap-1 mb-3">{Array.from({length:5}).map((_,k)=><Star key={k} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-200">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader eyebrow="Plans" title="Subscription Plans for Sellers" description="Start free. Upgrade when you're ready to scale." />
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <motion.div key={p.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative rounded-3xl p-8 ${p.highlight ? "neon-border glow-cyan" : "glass"} transition`}>
              {p.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[10px] font-bold tracking-wider rounded-full gradient-primary text-white">MOST POPULAR</span>}
              <h3 className="text-xl font-semibold text-white">{p.name}</h3>
              <p className="text-sm text-slate-400">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-5xl font-bold gradient-text">${p.price}</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="h-5 w-5 rounded-full bg-cyan-400/15 grid place-items-center"><Check className="h-3 w-3 text-cyan-300" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className={`mt-7 block text-center px-5 py-3 rounded-xl font-semibold transition ${p.highlight ? "gradient-primary text-white hover:scale-[1.02]" : "glass-strong text-white hover:border-cyan-400/40"}`}>
                {p.price === 0 ? "Start Free" : "Choose Plan"}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-[60%] rounded-full bg-cyan-500/30 blur-[120px]" />
          <div className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-purple-500/30 blur-[120px]" />
          <h2 className="relative text-4xl md:text-5xl font-bold tracking-tight">
            Ready to <span className="gradient-text">grow your business</span>?
          </h2>
          <p className="relative mt-4 text-slate-400 max-w-xl mx-auto">Join thousands of sellers building the future of commerce in Somalia.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="px-7 py-3.5 rounded-2xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-105 transition">Open your store</Link>
            <Link to="/products" className="px-7 py-3.5 rounded-2xl glass text-white font-semibold hover:border-cyan-400/40 transition">Browse marketplace</Link>
          </div>
        </div>
      </section>
    </>
  );
}
