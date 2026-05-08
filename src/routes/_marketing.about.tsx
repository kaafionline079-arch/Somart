import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Rocket, Users, Globe, Heart } from "lucide-react";
import { SectionHeader } from "@/components/marketing/SectionHeader";

export const Route = createFileRoute("/_marketing/about")({
  head: () => ({ meta: [{ title: "About — SoMart" }] }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { icon: Rocket, title: "Innovation", desc: "We ship fast and dream bigger." },
    { icon: Users, title: "Community", desc: "Built with and for Somali entrepreneurs." },
    { icon: Globe, title: "Reach", desc: "Connect buyers and sellers nationwide." },
    { icon: Heart, title: "Trust", desc: "Safety and integrity in every transaction." },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">We're building <span className="gradient-text">Somalia's commerce future</span></h1>
        <p className="mt-6 text-slate-400 text-lg">SoMart is the modern marketplace empowering local sellers and connecting them with millions of buyers — designed with care, built with technology.</p>
      </motion.div>
      <SectionHeader eyebrow="Our values" title="What we stand for" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {values.map((v,i)=>(
          <motion.div key={v.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.06}}
            className="glass rounded-2xl p-6 hover:border-cyan-400/40 transition">
            <div className="h-12 w-12 rounded-xl gradient-primary grid place-items-center mb-4"><v.icon className="h-6 w-6 text-white"/></div>
            <h3 className="font-semibold text-white">{v.title}</h3>
            <p className="text-sm text-slate-400 mt-2">{v.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
