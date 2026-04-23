import { motion } from "motion/react";
import { BookOpen } from "lucide-react";
import { resumeData } from "../data/resume";

export default function Projects() {
  const projects = resumeData.projects;

  return (
    <section id="research" className="py-24 px-6 relative z-10 bg-white/[0.02]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-[10px] uppercase tracking-widest opacity-50 mb-4">Academic Work</div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-[#F5F5F5] mb-2">Research & Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 backdrop-blur-md flex flex-col h-full group hover:border-brand/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 border border-brand/20 text-brand bg-brand/5 group-hover:bg-brand/10 transition-colors">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-50">{proj.stack}</div>
              </div>
              
              <h3 className="text-xl md:text-2xl font-serif italic text-[#F5F5F5] mb-4 group-hover:text-brand transition-colors">
                {proj.title}
              </h3>
              
              <ul className="mt-auto space-y-3">
                {proj.bullets.map((bullet, j) => (
                  <li key={j} className="text-white/60 text-[13px] leading-relaxed flex items-start gap-3">
                    <span className="text-brand mt-1 text-[10px]">■</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
