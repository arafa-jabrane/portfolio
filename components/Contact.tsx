import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-primary rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <div className="relative z-10">
          <h2 className="font-display font-bold text-4xl md:text-6xl text-black mb-6">
            READY TO START?
          </h2>
          <p className="font-sans text-black/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Currently looking for internship opportunities. Let's build something amazing together.
          </p>
          
          <a 
            href="mailto:contact@student-dev.com" 
            className="inline-block bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform"
          >
            contact@student-dev.com
          </a>

          <div className="mt-12 flex justify-center gap-6">
            <a href="#" className="p-3 bg-black/10 rounded-full hover:bg-black hover:text-white transition-colors text-black">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="p-3 bg-black/10 rounded-full hover:bg-black hover:text-white transition-colors text-black">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;