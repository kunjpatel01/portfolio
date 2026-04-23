import { motion } from "motion/react";
import { resumeData } from "../data/resume";

export default function Skills() {
  const skills = resumeData.skills;

  return (
    <section id="skills" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-[10px] uppercase tracking-widest opacity-50 mb-4">Core Expertise</div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-[#F5F5F5] mb-2">Qualifications</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <h3 className="text-[11px] text-brand mb-6 uppercase tracking-[0.2em] font-bold">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, j) => (
                  <span 
                    key={j} 
                    className="px-3 py-1 border border-white/10 text-[10px] uppercase tracking-tighter opacity-70 hover:opacity-100 hover:border-brand/50 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
