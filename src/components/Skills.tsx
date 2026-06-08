import { motion } from 'motion/react';
import { skills } from '../lib/data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

export default function Skills() {
  const colors = [
    "from-blue-500/20 to-cyan-500/10 border-cyan-500/30 text-cyan-300",
    "from-purple-500/20 to-pink-500/10 border-pink-500/30 text-pink-300",
    "from-emerald-500/20 to-teal-500/10 border-teal-500/30 text-teal-300",
    "from-amber-500/20 to-orange-500/10 border-orange-500/30 text-orange-300"
  ];

  return (
    <section id="skills" className="py-24 px-6 relative w-full max-w-6xl mx-auto border-t border-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 text-transparent bg-clip-text w-fit mb-4">
          Tech Arsenal
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-card rounded-2xl p-6 border-t font-sans transition-all hover:bg-slate-800/60`}
          >
            <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${colors[idx].split(' ')[3]}`}>
              <span className="text-slate-400 font-mono text-sm leading-none">&lt;</span>
              {skillGroup.category}
              <span className="text-slate-400 font-mono text-sm leading-none">/&gt;</span>
            </h3>
            
            <motion.div 
              className="flex flex-wrap gap-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {skillGroup.items.map((skill, sIdx) => (
                <motion.span
                  key={sIdx}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`bg-gradient-to-r ${colors[idx].split(' ').slice(0, 2).join(' ')} border ${colors[idx].split(' ')[2]} px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm shadow-sm transition-colors cursor-default`}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
