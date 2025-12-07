import React, { useState } from 'react';
import { CERTIFICATES_DATA, EDUCATION_DATA } from '../data';
import { XIcon } from './Icons';
import FadeIn from './FadeIn';
import { Certificate } from '../types';

const Certificates: React.FC = () => {
    const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

    // Calculate progress percentage
    const progress = Math.min(100, Math.round((EDUCATION_DATA.currentYear / EDUCATION_DATA.totalYears) * 100));

    return (
        <section id="certificates" className="py-20">
            <div className="container mx-auto px-4">
                <FadeIn direction="up">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
                        Education & <span className="text-cyber-teal">Certifications</span>
                    </h2>
                </FadeIn>

                {/* Education Section */}
                <FadeIn delay={100} direction="up">
                    <div className="glass-panel p-8 rounded-2xl max-w-3xl mx-auto mb-20">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-1">{EDUCATION_DATA.degree}</h3>
                                <p className="text-cyber-blue">{EDUCATION_DATA.university}</p>
                            </div>
                            <span className="text-gray-400 font-mono mt-2 md:mt-0">{EDUCATION_DATA.period}</span>
                        </div>
                        
                        <div className="relative pt-6">
                            <div className="flex justify-between text-xs text-gray-500 mb-2 uppercase tracking-wider">
                                <span>Start</span>
                                <span>Graduation (Expected)</span>
                            </div>
                            <div className="h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                                <div 
                                    className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple relative"
                                    style={{ width: `${progress}%` }}
                                >
                                    <div className="absolute right-0 top-0 h-full w-2 bg-white/50 animate-pulse"></div>
                                </div>
                            </div>
                            <div className="mt-2 text-right text-cyber-teal text-sm font-bold">
                                {progress}% Complete
                            </div>
                        </div>
                    </div>
                </FadeIn>

                {/* Certificates Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CERTIFICATES_DATA.map((cert, index) => (
                        <FadeIn key={cert.id} delay={index * 50} direction="up">
                            <div 
                                onClick={() => setSelectedCert(cert)}
                                className="glass-panel p-6 rounded-xl cursor-pointer hover:bg-white/5 hover:border-cyber-teal/50 transition-all duration-300 h-full flex flex-col group"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-2 rounded bg-white/5 ${cert.issuer.includes('Microsoft') ? 'text-blue-400' : cert.issuer.includes('Google') ? 'text-red-400' : 'text-yellow-400'}`}>
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.8l7.2 12.2H4.8L12 5.8z"/></svg>
                                    </div>
                                    <span className="text-xs font-mono text-gray-500">{cert.year}</span>
                                </div>
                                <h4 className="text-lg font-bold text-white group-hover:text-cyber-teal transition-colors mb-2">{cert.title}</h4>
                                <p className="text-sm text-gray-400 mt-auto">{cert.issuer}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                {/* Modal */}
                {selectedCert && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedCert(null)}></div>
                        <div className="glass-panel bg-cyber-dark p-8 rounded-2xl max-w-lg w-full relative z-10 border border-cyber-blue/30 shadow-[0_0_50px_rgba(0,243,255,0.2)] animate-pulse-slow">
                            <button 
                                onClick={() => setSelectedCert(null)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <XIcon className="w-6 h-6" />
                            </button>
                            
                            <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
                            <div className="flex items-center gap-2 mb-6 text-cyber-blue">
                                <span className="font-semibold">{selectedCert.issuer}</span>
                                <span>•</span>
                                <span>{selectedCert.year}</span>
                            </div>
                            
                            <p className="text-gray-300 leading-relaxed mb-8">
                                {selectedCert.description}
                            </p>
                            
                            <div className="flex justify-end">
                                <button 
                                    onClick={() => setSelectedCert(null)}
                                    className="px-6 py-2 rounded-full border border-gray-600 text-white hover:bg-white/5 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Certificates;
