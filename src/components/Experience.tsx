import { motion } from "motion/react";
import { resumeData } from "../data/resume";

export default function Experience() {
  const experiences = resumeData.experience;

  return (
    <section id="experience" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-[10px] uppercase tracking-widest opacity-50 mb-4">Professional History</div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-[#F5F5F5] mb-2">Experience</h2>
        </motion.div>

        <div className="relative border-l border-white/10 pl-6 md:pl-10 space-y-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-brand/50 group-hover:border-brand group-hover:shadow-[0_0_10px_var(--color-brand)] transition-all"></div>

              <div className="glass-card flex flex-col gap-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl md:text-2xl font-serif italic text-[#F5F5F5] group-hover:text-brand transition-colors">{exp.role}</h3>
                    <p className="text-white/60 font-light text-sm md:text-[11px] uppercase tracking-wider">{exp.company} • {exp.location}</p>
                  </div>
                  <div className="inline-flex px-3 py-1 border border-white/10 text-[10px] uppercase tracking-tighter opacity-70 self-start md:self-auto">
                    {exp.dates}
                  </div>
                </div>

                <ul className="mt-4 space-y-3">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="text-white/70 text-sm md:text-base leading-relaxed flex items-start gap-3">
                      <span className="text-brand/50 mt-1.5 text-xs">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
