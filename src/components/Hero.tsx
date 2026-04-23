import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { resumeData } from "../data/resume";
import { cn } from "../lib/utils";

export default function Hero() {
  const { name, title, summary } = resumeData.basics;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-12 overflow-hidden">
      <div className="max-w-5xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-start gap-6"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-brand text-[11px] uppercase tracking-[0.4em] font-bold mb-6 flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-brand/50"></span> {title}
          </motion.div>
          
          <h1 className="text-6xl sm:text-8xl md:text-[112px] font-serif italic tracking-tight leading-[0.85] mb-8">
            <span className="block text-[#F5F5F5]">{name}</span>
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-white/60 font-light mb-4">
            {summary}
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-8">
            <button 
              onClick={() => scrollToSection('experience')}
              className="px-8 py-4 bg-[#F5F5F5] text-[#050505] text-xs font-bold uppercase tracking-widest hover:bg-brand hover:text-white transition-all flex items-center gap-2 group"
            >
              <span>View Experience</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            
            <button 
              onClick={() => window.print()}
              className="px-8 py-4 border border-white/20 text-[#F5F5F5] text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-2 group"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
