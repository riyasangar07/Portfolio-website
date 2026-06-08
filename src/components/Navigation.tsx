import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { personalInfo } from '../lib/data';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-xl font-bold font-mono text-white cursor-pointer hover:text-cyan-400 transition-colors flex items-center gap-2"
          onClick={() => scrollTo('home')}
        >
          <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-slate-950 text-sm">
            {personalInfo.name.charAt(0)}
          </div>
          <span className="hidden sm:inline">Portfolio</span>
        </div>

        <ul className="flex items-center gap-6 hidden md:flex font-mono text-sm">
          <li><button onClick={() => scrollTo('skills')} className="text-slate-300 hover:text-white transition-colors">Skills()</button></li>
          <li><button onClick={() => scrollTo('projects')} className="text-slate-300 hover:text-white transition-colors">Projects()</button></li>
          <li><button onClick={() => scrollTo('experience')} className="text-slate-300 hover:text-white transition-colors">Experience()</button></li>
        </ul>
        
        <button 
          onClick={() => scrollTo('footer')}
          className="md:hidden text-slate-300 hover:text-white text-sm font-mono"
        >
          Contact()
        </button>
      </div>
    </motion.nav>
  );
}
