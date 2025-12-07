import React from 'react';
import { PROJECTS_DATA } from '../data';
import { ExternalLinkIcon } from './Icons';
import FadeIn from './FadeIn';

const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-20 bg-cyber-dark/30">
            <div className="container mx-auto px-4">
                <FadeIn direction="up">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
                        Featured <span className="text-cyber-blue">Projects</span>
                    </h2>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS_DATA.map((project, index) => (
                        <FadeIn key={project.id} delay={index * 150} direction="up">
                            <div className="group glass-panel rounded-2xl overflow-hidden h-full flex flex-col hover:border-cyber-blue/50 transition-all duration-500">
                                {/* Image Placeholder with overlay */}
                                <div className="relative h-48 overflow-hidden">
                                    <img 
                                        src={project.imageUrl} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-cyber-black to-transparent opacity-80"></div>
                                </div>
                                
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-teal transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6 text-sm flex-grow">
                                        {project.description}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 text-[10px] uppercase font-bold rounded bg-white/5 text-gray-300 border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <button className="w-full py-2 rounded border border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-black transition-all flex items-center justify-center gap-2 text-sm font-semibold">
                                        Request Case Study <ExternalLinkIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
