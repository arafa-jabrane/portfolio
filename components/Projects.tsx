import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-2">SELECTED WORKS</h2>
          <p className="text-textMuted font-mono text-sm uppercase tracking-widest">Case Studies 2024-2025</p>
        </div>
        <div className="h-[1px] bg-white/10 flex-1 ml-8 mb-2 hidden md:block"></div>
      </div>

      <div className="grid gap-12">
        {PROJECTS.map((project, index) => (
          <div key={project.id} className="group relative bg-surface border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-colors duration-500">
            <div className="grid lg:grid-cols-2 gap-0">
              
              {/* Content Side */}
              <div className="p-8 md:p-12 flex flex-col justify-between order-2 lg:order-1">
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-textMuted uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="font-display font-bold text-3xl text-white mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="pl-4 border-l-2 border-white/10">
                      <p className="text-xs font-mono text-textMuted uppercase mb-1">The Challenge</p>
                      <p className="text-sm text-gray-300">{project.problem}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href={project.liveUrl} className="flex items-center gap-2 text-white font-bold hover:text-primary transition-colors group/link">
                    Live Demo <ArrowUpRight className="w-4 h-4 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                  <a href={project.githubUrl} className="flex items-center gap-2 text-textMuted hover:text-white transition-colors">
                    <Github className="w-4 h-4" /> Source
                  </a>
                </div>
              </div>

              {/* Image Side */}
              <div className="order-1 lg:order-2 bg-black/50 relative overflow-hidden h-64 lg:h-auto border-b lg:border-b-0 lg:border-l border-white/10">
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10 opacity-60 lg:opacity-0"></div>
                <img 
                  src={`https://picsum.photos/800/600?random=${project.id}`} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;