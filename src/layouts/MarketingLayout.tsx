import { Outlet } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <motion.main
        key={typeof window !== "undefined" ? window.location.pathname : "ssr"}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 pt-28"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}
