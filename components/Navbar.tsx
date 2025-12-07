
import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon } from './Icons';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Certificates', href: '#certificates' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <nav 
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-cyber-black/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'}`}
            aria-label="Main navigation"
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <a 
                    href="#" 
                    className="text-2xl font-display font-bold text-white tracking-wider transition-all duration-300 ease-out hover:text-cyber-blue [text-shadow:0_0_0_transparent] hover:[text-shadow:0_0_15px_rgba(0,243,255,0.8)]"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-label="Hardik Garg Portfolio Home - Scroll to top"
                >
                    HG<span className="text-cyber-blue">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8" role="menubar">
                    {navLinks.map(link => (
                        <a 
                            key={link.name} 
                            href={link.href} 
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="text-sm font-medium text-gray-300 transition-all duration-300 ease-in-out hover:text-cyber-teal hover:scale-105 [text-shadow:0_0_0_transparent] hover:[text-shadow:0_0_12px_rgba(10,255,230,0.6)]"
                            role="menuitem"
                            aria-label={`Scroll to ${link.name} section`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button 
                    className="md:hidden text-white hover:text-cyber-teal transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                >
                    {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div 
                id="mobile-menu"
                className={`fixed inset-0 bg-cyber-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                aria-hidden={!isMobileMenuOpen}
            >
                 {navLinks.map(link => (
                    <a 
                        key={link.name} 
                        href={link.href} 
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="text-2xl font-display font-bold text-white transition-all duration-300 ease-in-out hover:text-cyber-blue [text-shadow:0_0_0_transparent] hover:[text-shadow:0_0_20px_rgba(0,243,255,0.6)]"
                        aria-label={`Scroll to ${link.name} section`}
                    >
                        {link.name}
                    </a>
                ))}
                <button 
                    className="absolute top-6 right-4 text-gray-400 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close menu"
                >
                    <XIcon className="w-8 h-8" />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
