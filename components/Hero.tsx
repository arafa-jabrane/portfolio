import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Terminal, Circle } from 'lucide-react';
import { Language } from '../types';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Hero Card */}
        <div className="lg:col-span-8 bg-surface border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {language === Language.EN ? "AVAILABLE FOR INTERNSHIP" : "DISPONIBLE POUR STAGE"}
            </div>
            <div className="font-mono text-xs text-textMuted hidden sm:block">
              {time}
            </div>
          </div>

          <div className="z-10">
            <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] text-white mb-6">
              FULL STACK<br />
              <span className="text-textMuted">DEVELOPER</span>
            </h1>
            <p className="font-sans text-lg text-textMuted max-w-xl mb-8 leading-relaxed">
              {language === Language.EN 
                ? "Engineering scalable digital solutions with a focus on performance, user experience, and clean architecture."
                : "Conception de solutions numériques évolutives axées sur la performance, l'expérience utilisateur et une architecture propre."}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-primary text-black px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors flex items-center gap-2">
                {language === Language.EN ? "View Work" : "Voir Projets"}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/5 text-white border border-white/10 px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition-colors flex items-center gap-2">
                {language === Language.EN ? "Download CV" : "Télécharger CV"}
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column Grid */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Profile Card */}
          <div className="flex-1 bg-surface border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="w-32 h-32 rounded-full border-2 border-primary/20 p-1 mb-6 relative">
              <div className="absolute inset-0 border-2 border-primary/50 rounded-full border-t-transparent animate-spin"></div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=300&h=300" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="text-center">
              <h3 className="font-display font-bold text-xl text-white">Student Developer</h3>
              <p className="text-sm text-textMuted font-mono mt-1">@github_user</p>
            </div>
          </div>

          {/* Tech Stack Mini-Display */}
          <div className="bg-[#0c0c0e] border border-white/10 rounded-3xl p-6 font-mono text-xs text-textMuted overflow-hidden relative">
            <div className="absolute top-4 right-4 flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
            </div>
            <div className="mt-4 space-y-2 opacity-70">
              <p><span className="text-primary">const</span> stack = {'{'}</p>
              <p className="pl-4">frontend: [<span className="text-yellow-300">'React'</span>, <span className="text-yellow-300">'Next.js'</span>],</p>
              <p className="pl-4">backend: [<span className="text-yellow-300">'Node'</span>, <span className="text-yellow-300">'Laravel'</span>],</p>
              <p className="pl-4">db: [<span className="text-yellow-300">'SQL'</span>, <span className="text-yellow-300">'Mongo'</span>]</p>
              <p>{'};'}</p>
              <p className="text-emerald-500/80 animate-pulse mt-2">{'>'} System ready_</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;