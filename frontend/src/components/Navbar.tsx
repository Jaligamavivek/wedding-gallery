import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import GaneshaLogo from "./GaneshaLogo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-yellow-700/30">
      {/* Top gold strip */}
      <div className="h-1 gold-gradient w-full" />

      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div style={{ filter: "drop-shadow(0 0 8px rgba(201,168,76,0.6))" }}>
            <GaneshaLogo size={44} />
          </div>
          <div className="hidden sm:block">
            <p className="font-bold text-sm leading-tight gold-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              Gallery
            </p>
            <p className="text-yellow-600/70 text-xs leading-tight">Photo Gallery</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm ml-auto">
          <Link to="/" className={`transition-colors ${pathname === "/" ? "text-yellow-400 font-semibold" : "text-yellow-100/70 hover:text-yellow-300"}`}>
            Home
          </Link>
          <Link to="/gallery" className={`transition-colors ${pathname === "/gallery" ? "text-yellow-400 font-semibold" : "text-yellow-100/70 hover:text-yellow-300"}`}>
            Gallery
          </Link>
        </nav>

        <button className="md:hidden p-2 text-yellow-300 ml-auto" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass border-t border-yellow-700/30 overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-3 gap-3 text-sm">
              <Link to="/" onClick={() => setOpen(false)} className="text-yellow-200 hover:text-yellow-400">Home</Link>
              <Link to="/gallery" onClick={() => setOpen(false)} className="text-yellow-200 hover:text-yellow-400">Gallery</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
