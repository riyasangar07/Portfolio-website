import { motion } from 'motion/react';
import { experiences } from '../lib/data';
import { Briefcase, Code2, Laptop } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase size={20} />,
  Code2: <Code2 size={20} />,
  Laptop: <Laptop size={20} />
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative w-full max-w-4xl mx-auto border-t border-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text w-fit mb-4">
          Experience
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
      </motion.div>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:pl-8 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 md:pl-0"
          >
            <div className={`absolute -left-[45px] md:-left-[49px] p-2 rounded-full ${exp.color} text-white shadow-lg border-4 border-slate-950 flex items-center justify-center top-0 md:top-2 hover:scale-110 transition-transform`}>
              {iconMap[exp.icon]}
            </div>
            
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] group hover:border-slate-700 hover:bg-slate-800/60 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                  {exp.role}
                </h3>
                <span className="font-mono text-xs text-slate-400 mt-3 md:mt-0 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full inline-flex md:block w-fit">
                  {exp.duration}
                </span>
              </div>
              
              <h4 className="text-lg font-medium text-slate-300 mb-4 font-mono">
                @ {exp.company}
              </h4>
              
              <p className="text-slate-400 leading-relaxed">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
