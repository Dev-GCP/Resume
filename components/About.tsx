import React, { useState } from 'react';
import { PERSONAL_INFO, TIMELINE_DATA } from '../data';
import FadeIn from './FadeIn';

const About: React.FC = () => {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <section id="about" className="py-20 bg-cyber-black/80 relative">
            <div className="container mx-auto px-4">
                <FadeIn direction="up">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        About <span className="text-cyber-blue">Me</span>
                    </h2>
                </FadeIn>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Bio */}
                    <div className="lg:col-span-1">
                        <FadeIn direction="right" delay={100}>
                            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-1 h-full bg-cyber-purple"></div>
                                <h3 className="text-2xl font-display font-bold text-white mb-6">Professional Summary</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    {PERSONAL_INFO.bio}
                                </p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {['Security', 'Identity', 'Azure', 'AI'].map(tag => (
                                        <span key={tag} className="px-3 py-1 rounded-full bg-cyber-blue/10 text-cyber-blue text-xs border border-cyber-blue/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Timeline */}
                    <div className="lg:col-span-2">
                         <h3 className="text-2xl font-display font-bold text-white mb-8 pl-4 lg:pl-0">Journey</h3>
                         <div className="relative">
                            {/* Vertical line for mobile, Horizontal for desktop could be tricky with responsive, stick to vertical for consistency but styled nicely */}
                            <div className="absolute left-4 lg:left-8 top-0 h-full w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-purple to-transparent"></div>
                            
                            <div className="space-y-8">
                                {TIMELINE_DATA.map((item, index) => (
                                    <FadeIn key={item.id} delay={index * 100} direction="left">
                                        <div className="relative pl-12 lg:pl-20">
                                            {/* Node */}
                                            <div className="absolute left-[10px] lg:left-[26px] top-1.5 w-4 h-4 rounded-full bg-cyber-black border-2 border-cyber-teal shadow-[0_0_10px_#0affe6] z-10 group-hover:scale-125 transition-transform"></div>
                                            
                                            <div 
                                                className={`glass-panel p-6 rounded-xl cursor-pointer transition-all duration-300 hover:border-cyber-blue/30 ${expandedId === item.id ? 'bg-white/5 border-cyber-blue/40' : ''}`}
                                                onClick={() => toggleExpand(item.id)}
                                            >
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                                                    <h4 className="text-xl font-bold text-white">{item.role}</h4>
                                                    <span className="text-sm text-cyber-teal font-mono">{item.period}</span>
                                                </div>
                                                <div className="text-lg text-gray-400 mb-2">{item.company}</div>
                                                
                                                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedId === item.id ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                                                    <p className="text-gray-300 border-t border-gray-700 pt-4">
                                                        {item.details}
                                                    </p>
                                                    <div className="mt-2 text-xs text-cyber-purple uppercase tracking-wider">
                                                        {item.type}
                                                    </div>
                                                </div>
                                                
                                                {expandedId !== item.id && (
                                                    <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                                        Click to expand
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
