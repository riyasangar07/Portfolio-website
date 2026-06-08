import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../lib/data';

export default function Footer() {
  return (
    <footer id="footer" className="w-full py-12 px-6 border-t border-slate-800 mt-20 relative overflow-hidden bg-slate-950 text-slate-50">
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none"></div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-3">
            Let's connect
          </h2>
          <p className="text-slate-400 font-mono text-sm max-w-md leading-relaxed">
            Always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>
        
        <div className="flex gap-5">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-100 hover:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-cyan-400/20 hover:-translate-y-1.5 focus:outline-none">
            <Github size={24} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-100 hover:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-purple-400/20 hover:-translate-y-1.5 focus:outline-none">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-100 hover:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-pink-400/20 hover:-translate-y-1.5 focus:outline-none">
            <Mail size={24} />
          </a>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 font-mono">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p className="mt-3 md:mt-0 flex items-center">
          Built with <span className="text-pink-500 mx-1.5">❤</span> using React & Tailwind
        </p>
      </div>
    </footer>
  );
}
