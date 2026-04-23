import { motion } from "motion/react";
import { Mail, Phone, Linkedin, ArrowUp } from "lucide-react";
import { resumeData } from "../data/resume";
import { cn } from "../lib/utils";

export default function Footer() {
  const { name, email, phone, links } = resumeData.basics;
  const { extra } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-background pt-16 pb-8 px-6 text-white/50 text-sm">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-white font-serif italic text-2xl mb-6">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-brand transition-colors text-[13px] tracking-wider uppercase">
                  <Mail className="w-4 h-4" />
                  <span>{email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${phone}`} className="flex items-center gap-3 hover:text-brand transition-colors text-[13px] tracking-wider uppercase">
                  <Phone className="w-4 h-4" />
                  <span>{phone}</span>
                </a>
              </li>
              {links.map((link, i) => (
                <li key={i}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand transition-colors text-[13px] tracking-wider uppercase">
                    <Linkedin className="w-4 h-4" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Details */}
          <div>
            <h3 className="text-white font-serif italic text-2xl mb-6">Additional Info</h3>
            <ul className="space-y-4">
              {extra.filter(item => item.category !== 'Declaration').map((item, i) => (
                <li key={i} className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">{item.category}</span>
                  <span className="text-white/70 text-[13px]">{item.item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Declaration & Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center md:text-left">
            <p className="font-serif italic text-white/40 mb-2">
              "{extra.find(e => e.category === 'Declaration')?.item}"
            </p>
            <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">© {new Date().getFullYear()} {name}. All rights reserved.</p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="p-3 bg-white/5 hover:bg-white/10 transition-colors border border-white/10 flex items-center justify-center group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
