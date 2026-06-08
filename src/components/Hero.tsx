import { motion } from 'motion/react';
import { personalInfo } from '../lib/data';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 w-full pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-cyan-600/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-pink-600/20 blur-[120px]" />
      </div>

      <div className="z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-transparent bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 p-1 mb-8 shadow-[0_0_40px_rgba(168,85,247,0.4)]"
        >
          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
            <span className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-cyan-400 to-pink-500 text-transparent bg-clip-text">
              {personalInfo.name.charAt(0)}
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 flex flex-col md:flex-row items-center gap-3"
        >
          Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-sm">{personalInfo.name}</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-3xl font-medium text-slate-300 mb-6 font-mono"
        >
          {personalInfo.title} //
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl text-center mb-10 leading-relaxed"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex gap-4 md:gap-6 justify-center"
        >
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-3 bg-slate-800/80 hover:bg-slate-700 hover:text-cyan-400 transition-colors rounded-full text-slate-300 group hover:-translate-y-1 transform duration-300 shadow-lg">
            <Github size={24} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-slate-800/80 hover:bg-slate-700 hover:text-purple-400 transition-colors rounded-full text-slate-300 group hover:-translate-y-1 transform duration-300 shadow-lg">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="p-3 bg-slate-800/80 hover:bg-slate-700 hover:text-pink-400 transition-colors rounded-full text-slate-300 group hover:-translate-y-1 transform duration-300 shadow-lg">
            <Mail size={24} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 animate-bounce cursor-pointer flex flex-col items-center text-slate-500 hover:text-cyan-400 transition-colors"
        onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs uppercase tracking-widest mb-2 font-mono">Explore</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
