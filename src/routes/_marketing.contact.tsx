import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/_marketing/contact")({
  head: () => ({ meta: [{ title: "Contact — SoMart" }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="text-center mb-14">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Get in <span className="gradient-text">touch</span></h1>
        <p className="mt-4 text-slate-400">We'd love to hear from you. Our team is here to help.</p>
      </motion.div>
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[
            { i: Mail, l: "Email", v: "hello@somart.so" },
            { i: Phone, l: "Phone", v: "+252 61 000 0000" },
            { i: MapPin, l: "Office", v: "Mogadishu, Somalia" },
          ].map((c,i)=>(
            <motion.div key={c.l} initial={{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.06}}
              className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl gradient-primary grid place-items-center"><c.i className="h-5 w-5 text-white"/></div>
              <div><p className="text-xs text-slate-500">{c.l}</p><p className="font-semibold text-white">{c.v}</p></div>
            </motion.div>
          ))}
        </div>
        <motion.form initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          onSubmit={(e)=>e.preventDefault()}
          className="lg:col-span-3 glass-strong rounded-3xl p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="First name" placeholder="Amina" />
            <Field label="Last name" placeholder="Hassan" />
          </div>
          <Field label="Email" placeholder="you@somart.so" type="email" />
          <Field label="Subject" placeholder="How can we help?" />
          <div>
            <label className="text-sm text-slate-300">Message</label>
            <textarea rows={5} placeholder="Tell us a bit more…"
              className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50" />
          </div>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition">
            Send message <Send className="h-4 w-4" />
          </button>
        </motion.form>
      </div>
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <input {...rest} className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50" />
    </div>
  );
}
