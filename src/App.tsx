/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <Navigation />
      
      <main className="flex flex-col items-center w-full">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
      </main>
      
      <Footer />
    </div>
  );
}
