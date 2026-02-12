import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-10 border-y border-white/5 bg-surface/30 backdrop-blur overflow-hidden">
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex gap-12 items-center">
          {/* First Loop */}
          {SKILLS.map((skill, index) => (
            <div key={`s1-${index}`} className="flex items-center gap-3 text-textMuted hover:text-white transition-colors">
              <div className="text-primary">{skill.icon}</div>
              <span className="font-display font-medium text-xl uppercase tracking-wider">{skill.name}</span>
            </div>
          ))}
           {/* Second Loop for seamlessness */}
           {SKILLS.map((skill, index) => (
            <div key={`s2-${index}`} className="flex items-center gap-3 text-textMuted hover:text-white transition-colors">
              <div className="text-primary">{skill.icon}</div>
              <span className="font-display font-medium text-xl uppercase tracking-wider">{skill.name}</span>
            </div>
          ))}
        </div>
        
        {/* Gradient Fade Edges */}
        <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-background to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default Skills;