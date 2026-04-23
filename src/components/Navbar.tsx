import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { resumeData } from "../data/resume";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Experience", href: "#experience" },
    { label: "Research", href: "#research" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1024px] mx-auto px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 border border-white/20 flex items-center justify-center font-serif italic text-xl bg-white/5 backdrop-blur-sm group-hover:border-brand transition-colors">
            KP
          </div>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 font-medium hidden sm:block">Portfolio © {new Date().getFullYear()}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-semibold opacity-70">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:opacity-100 transition-opacity"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${resumeData.basics.email}`}
            className="hover:opacity-100 transition-opacity text-brand"
          >
            Contact
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
