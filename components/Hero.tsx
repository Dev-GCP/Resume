
import React from 'react';
import { PERSONAL_INFO } from '../data';
import { LinkedinIcon, GithubIcon, MailIcon, DownloadIcon, PhoneIcon } from './Icons';
import FadeIn from './FadeIn';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
            <FadeIn delay={100} direction="right">
                <h2 className="text-cyber-teal font-display tracking-widest text-sm uppercase mb-2">
                    {PERSONAL_INFO.location}
                </h2>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 leading-tight">
                    {PERSONAL_INFO.name}
                </h1>
                <h2 className="text-2xl md:text-3xl text-gray-300 font-light mb-6">
                    {PERSONAL_INFO.title}
                </h2>
                <div className="h-1 w-24 bg-cyber-blue mx-auto lg:mx-0 mb-6 rounded-full shadow-[0_0_10px_#00f3ff]"></div>
                <p className="text-xl text-cyber-blue font-mono typewriter">
                    {PERSONAL_INFO.tagline}
                </p>
            </FadeIn>

            <FadeIn delay={300} direction="up">
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
                    <a 
                        href={`tel:${PERSONAL_INFO.phone}`} 
                        className="flex items-center gap-2 text-gray-400 hover:text-cyber-teal transition-colors"
                    >
                        <PhoneIcon className="w-5 h-5" />
                        <span>{PERSONAL_INFO.phone}</span>
                    </a>
                    <a 
                        href={`mailto:${PERSONAL_INFO.email}`} 
                        className="flex items-center gap-2 text-gray-400 hover:text-cyber-teal transition-colors"
                    >
                        <MailIcon className="w-5 h-5" />
                        <span>{PERSONAL_INFO.email}</span>
                    </a>
                </div>
            </FadeIn>

            <FadeIn delay={500} direction="up">
                <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
                    <button className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full border border-cyber-blue text-cyber-blue font-semibold hover:text-black transition-all duration-300">
                        <div className="absolute inset-0 w-0 bg-cyber-blue transition-all duration-[250ms] ease-out group-hover:w-full"></div>
                        <span className="relative flex items-center gap-2">
                            Download Résumé <DownloadIcon className="w-5 h-5" />
                        </span>
                    </button>
                    <a href="#contact" className="group relative px-8 py-3 bg-cyber-dark overflow-hidden rounded-full border border-gray-700 text-white font-semibold hover:border-cyber-purple transition-all duration-300">
                        <span className="group-hover:text-cyber-purple transition-colors">Book a Call</span>
                    </a>
                </div>
            </FadeIn>

            <FadeIn delay={700} direction="up">
                <div className="flex gap-6 mt-8 justify-center lg:justify-start">
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyber-blue transition-all hover:scale-110">
                        <LinkedinIcon className="w-8 h-8" />
                    </a>
                    {/* Optional GitHub */}
                    <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyber-purple transition-all hover:scale-110">
                        <GithubIcon className="w-8 h-8" />
                    </a>
                </div>
            </FadeIn>
        </div>

        {/* Photo Placeholder */}
        <div className="order-1 lg:order-2 flex justify-center relative">
             <FadeIn delay={200} direction="left" className="relative group">
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-cyber-dark bg-cyber-dark/50 overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.2)] group-hover:shadow-[0_0_50px_rgba(0,243,255,0.4)] transition-all duration-500">
                    {PERSONAL_INFO.photo ? (
                         <div className="w-full h-full relative">
                            {/* Image with filters for cyber look: Adjusted object-position to focus on face */}
                            <img 
                                src={PERSONAL_INFO.photo} 
                                alt={PERSONAL_INFO.name} 
                                className="w-full h-full object-cover object-[50%_20%] filter grayscale-[30%] contrast-125 brightness-110 hover:grayscale-0 hover:contrast-100 hover:brightness-100 transition-all duration-500" 
                            />
                            {/* Subtle overlay to tint the image slightly blue when in 'cyber' mode */}
                            <div className="absolute inset-0 bg-cyber-blue/10 pointer-events-none mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
                        </div>
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                            <span className="text-6xl mb-2">👤</span>
                        </div>
                    )}
                </div>

                {/* Decorative Rings */}
                <div className="absolute inset-0 -m-4 rounded-full border border-cyber-blue/30 border-dashed animate-spin-slow pointer-events-none"></div>
                <div className="absolute inset-0 -m-8 rounded-full border border-cyber-purple/20 pointer-events-none"></div>
             </FadeIn>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-cyber-teal/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
