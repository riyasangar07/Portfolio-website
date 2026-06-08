import { motion } from 'motion/react';
import { projects } from '../lib/data';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative w-full max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text w-fit mb-4">
          Key Projects
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-2xl hover:border-slate-700 transition-all duration-300"
          >
            <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${project.color}`}></div>
            
            <div className="p-8 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3 text-slate-500">
                  <a href="#" className="hover:text-white transition-colors hover:scale-110 transform" aria-label="GitHub Repository"><Github size={20} /></a>
                  <a href="#" className="hover:text-white transition-colors hover:scale-110 transform" aria-label="Live Demo"><ExternalLink size={20} /></a>
                </div>
              </div>
              
              <p className="text-slate-400 mb-8 max-w-md flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="text-xs font-mono text-slate-300 bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800 tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Subtle glow effect on hover */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-[0.03] blur transition-opacity duration-300 pointer-events-none`}></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
