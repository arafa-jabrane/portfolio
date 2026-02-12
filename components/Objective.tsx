import React from 'react';
import { Region, Language } from '../types';

interface ObjectiveProps {
  language: Language;
  region: Region;
}

const Objective: React.FC<ObjectiveProps> = ({ language, region }) => {
  const isFrench = language === Language.FR;

  return (
    <section id="about" className="py-24 bg-surface border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-mono text-primary text-sm uppercase tracking-widest mb-6">
          {isFrench ? "/// OBJECTIF DE CARRIÈRE" : "/// CAREER OBJECTIVE"}
        </h2>
        
        <p className="font-display font-medium text-3xl md:text-4xl text-white leading-tight mb-12">
          {isFrench 
            ? "Motivé, rigoureux et autonome, je cherche un stage en développement Full-Stack afin de mettre en pratique mes compétences techniques et contribuer activement à des projets innovants."
            : "Motivated Full-Stack Developer student seeking an internship to apply technical skills in real-world projects, contribute to innovative teams, and continue growing professionally."
          }
        </p>

        {region !== Region.INTERNATIONAL && (
          <div className="inline-block border border-white/10 bg-black/20 rounded-xl p-6 backdrop-blur-sm">
             <p className="font-sans text-gray-400 italic">
               "{region === Region.MOROCCO 
                  ? (isFrench ? "Je suis très motivé à l'idée de contribuer à une entreprise technologique marocaine dynamique." : "Highly motivated to contribute to a dynamic Moroccan tech company.")
                  : (isFrench ? "Motivé à rejoindre un environnement de développement international et structuré." : "Motivated to join an international and structured development environment.")
               }"
             </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Objective;