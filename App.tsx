import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Objective from './components/Objective';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import { Language, Region } from './types';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [region, setRegion] = useState<Region>(Region.INTERNATIONAL);

  return (
    <div className="min-h-screen bg-background text-text font-sans selection:bg-primary selection:text-black">
      {/* Global Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-[0.03]"></div>
         <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar 
          language={language} 
          setLanguage={setLanguage}
          region={region}
          setRegion={setRegion}
        />
        
        <main className="flex-grow flex flex-col">
          <Hero language={language} />
          <Skills />
          <Projects />
          <Objective language={language} region={region} />
          <Contact />
        </main>

        <footer className="py-8 text-center text-textMuted text-xs font-mono border-t border-white/5 bg-surface/50">
          <p>SYSTEM.STATUS: ONLINE // © {new Date().getFullYear()}</p>
        </footer>

        <AIChat />
      </div>
    </div>
  );
};

export default App;