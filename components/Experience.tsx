import React from 'react';
import { EXPERIENCE_DATA } from '../data';
import { CheckCircleIcon } from './Icons';
import FadeIn from './FadeIn';

const Experience: React.FC = () => {
    return (
        <section id="experience" className="py-20 bg-cyber-dark/50">
            <div className="container mx-auto px-4">
                <FadeIn direction="up">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
                        Work <span className="text-cyber-purple">Experience</span>
                    </h2>
                </FadeIn>

                <div className="grid gap-8 max-w-4xl mx-auto">
                    {EXPERIENCE_DATA.map((exp, index) => (
                        <FadeIn key={exp.id} delay={index * 100} direction="up">
                            <div className="glass-panel p-8 rounded-2xl border-l-4 border-l-cyber-blue hover:border-l-cyber-purple transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                                <div className="flex flex-col md:flex-row justify-between mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-cyber-blue transition-colors">{exp.role}</h3>
                                        <div className="text-lg text-gray-400 font-medium">{exp.company}</div>
                                    </div>
                                    <div className="text-right mt-2 md:mt-0">
                                        <div className="text-cyber-teal font-mono text-sm">{exp.period}</div>
                                        <div className="text-gray-500 text-sm">{exp.location}</div>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-6">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <CheckCircleIcon className="w-5 h-5 text-cyber-purple shrink-0 mt-0.5" />
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="border-t border-gray-800 pt-4 mt-auto">
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <span className="text-xs uppercase tracking-wider text-gray-500 mr-2">Tech Stack:</span>
                                        {exp.tools.map(tool => (
                                            <span key={tool} className="px-3 py-1 text-xs rounded-full bg-cyber-blue/5 text-cyber-blue border border-cyber-blue/10 group-hover:bg-cyber-blue/10 transition-colors">
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
