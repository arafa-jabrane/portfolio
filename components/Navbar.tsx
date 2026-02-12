import React, { useState } from 'react';
import { Settings, Globe, MapPin } from 'lucide-react';
import { Language, Region } from '../types';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  region: Region;
  setRegion: (reg: Region) => void;
}

const Navbar: React.FC<NavbarProps> = ({ language, setLanguage, region, setRegion }) => {
  const [showSettings, setShowSettings] = useState(false);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'About', href: '#about' },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="bg-surface/80 backdrop-blur-md border border-white/10 rounded-full px-2 py-2 flex items-center shadow-2xl">
        <a href="#" className="px-4 py-2 font-display font-bold text-lg tracking-tight hover:text-primary transition-colors">
          Dev<span className="text-primary">.</span>
        </a>
        
        <div className="h-6 w-[1px] bg-white/10 mx-2"></div>

        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-textMuted hover:text-white hover:bg-white/5 rounded-full transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block"></div>

        <div className="relative">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-full transition-colors ${showSettings ? 'bg-primary text-black' : 'hover:bg-white/5 text-textMuted hover:text-white'}`}
          >
            <Settings className="w-5 h-5" />
          </button>
          
          {showSettings && (
            <div className="absolute right-0 top-12 mt-2 w-56 bg-surface border border-white/10 rounded-xl shadow-xl p-2 animate-fade-in-up">
              <div className="text-xs font-mono text-textMuted uppercase px-3 py-2">Configuration</div>
              
              <div className="space-y-1">
                <button
                  onClick={() => { setLanguage(language === Language.EN ? Language.FR : Language.EN); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-white/5 transition-colors"
                >
                  <span className="flex items-center"><Globe className="w-4 h-4 mr-2" /> Language</span>
                  <span className="font-mono text-xs bg-white/10 px-2 py-0.5 rounded text-primary">{language}</span>
                </button>

                <div className="h-[1px] bg-white/5 my-1"></div>

                <div className="px-3 py-1 text-xs text-textMuted">Region Focus</div>
                {Object.values(Region).map((r) => (
                    <button
                    key={r}
                    onClick={() => { setRegion(r); }}
                    className={`w-full text-left px-3 py-2 text-xs font-mono rounded-lg transition-colors ${region === r ? 'bg-primary/10 text-primary' : 'hover:bg-white/5 text-textMuted'}`}
                    >
                    {r}
                    </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <a 
          href="#contact"
          className="ml-2 bg-white text-black hover:bg-primary transition-colors px-5 py-2 rounded-full text-sm font-bold md:block hidden"
        >
          Let's Talk
        </a>
      </nav>
    </div>
  );
};

export default Navbar;