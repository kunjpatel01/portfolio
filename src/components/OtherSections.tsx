import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import { resumeData } from "../data/resume";

export default function OtherSections() {
  const { education, certifications } = resumeData;

  return (
    <section id="education" className="py-24 px-6 relative z-10 bg-white/[0.02]">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Education Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex items-center gap-4"
          >
            <div className="p-3 border border-white/10 bg-white/5 backdrop-blur-sm">
              <GraduationCap className="w-6 h-6 text-brand" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif italic text-white/90">Education</h2>
          </motion.div>

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-6 border-l border-white/10"
              >
                <div className="absolute w-2 h-2 bg-brand -left-[4.5px] top-2 rounded-full"></div>
                <h3 className="text-lg md:text-xl font-serif italic text-white/90">{edu.degree}</h3>
                <p className="text-xs uppercase tracking-widest text-white/50 mt-2 leading-relaxed">{edu.institution}</p>
                <div className="flex items-center gap-4 mt-3 text-[10px] uppercase tracking-widest">
                  <span className="text-brand opacity-80">{edu.dates}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-white/60">{edu.marks}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex items-center gap-4"
          >
            <div className="p-3 border border-white/10 bg-white/5 backdrop-blur-sm">
              <Award className="w-6 h-6 text-brand" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif italic text-white/90">Certifications</h2>
          </motion.div>

          <div className="space-y-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-5 border border-white/10 bg-white/5 backdrop-blur-sm hover:border-brand/30 transition-colors"
              >
                <p className="text-[13px] text-white/70 leading-relaxed">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
