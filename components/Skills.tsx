import React from 'react';
import { SKILLS_DATA } from '../data';
import FadeIn from './FadeIn';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
            <FadeIn direction="up">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
                    Technical <span className="text-cyber-teal">Arsenal</span>
                </h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SKILLS_DATA.map((skillGroup, index) => {
                    const radius = 30;
                    const circumference = 2 * Math.PI * radius;
                    const strokeDashoffset = circumference - (skillGroup.level / 100) * circumference;

                    return (
                        <FadeIn key={index} delay={index * 100} direction="up">
                            <div className="glass-panel p-6 rounded-2xl group hover:bg-white/5 transition-all duration-300 border-t border-transparent hover:border-cyber-teal/50">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-display font-bold text-white group-hover:text-cyber-teal transition-colors">
                                        {skillGroup.category}
                                    </h3>
                                    
                                    {/* Radial Chart */}
                                    <div className="relative w-16 h-16 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle
                                                cx="32"
                                                cy="32"
                                                r={radius}
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                fill="transparent"
                                                className="text-gray-800"
                                            />
                                            <circle
                                                cx="32"
                                                cy="32"
                                                r={radius}
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                fill="transparent"
                                                strokeDasharray={circumference}
                                                strokeDashoffset={strokeDashoffset}
                                                className="text-cyber-blue transition-all duration-1000 ease-out"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <span className="absolute text-xs font-bold text-white">{skillGroup.level}%</span>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-400 mb-4 h-10 line-clamp-2">
                                    {skillGroup.details}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.skills.map(skill => (
                                        <span 
                                            key={skill} 
                                            className="px-2 py-1 text-xs rounded bg-cyber-dark border border-gray-700 text-gray-300 group-hover:border-cyber-blue/30 group-hover:text-cyber-blue transition-colors cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    );
                })}
            </div>
        </div>
    </section>
  );
};

export default Skills;
