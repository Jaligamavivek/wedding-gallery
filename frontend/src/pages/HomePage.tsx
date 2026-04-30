import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Images } from "lucide-react";
import GaneshaLogo from "../components/GaneshaLogo";

export default function HomePage() {
  return (
    <div className="min-h-screen pt-16 paisley-bg">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-24 overflow-hidden min-h-screen"
        style={{ background: "linear-gradient(160deg, #1A0A0E 0%, #4A0E1A 40%, #7B1C2E 70%, #2A0A10 100%)" }}>

        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #C9A84C, transparent)", transform: "translate(-30%, -30%)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #E8751A, transparent)", transform: "translate(30%, 30%)" }} />

        {/* Ganesha */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-4">
          <div style={{ filter: "drop-shadow(0 0 24px rgba(201,168,76,0.5))" }}>
            <GaneshaLogo size={140} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10 flex flex-col items-center gap-5 max-w-3xl">

          <div className="ornament-divider w-48 text-xs text-yellow-500/70 tracking-widest uppercase">
            ✦ Welcome ✦
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="gold-text">Gallery</span>
          </h1>

          <div className="ornament-divider w-64 text-xs text-yellow-500/70">
            ✦ ✦ ✦
          </div>

          <div className="flex flex-wrap gap-3 justify-center mt-2">
            <Link to="/gallery"
              className="flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 gold-gradient text-stone-900 shadow-lg shadow-yellow-900/30">
              <Images size={17} /> Open Gallery <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />
      </section>
    </div>
  );
}
