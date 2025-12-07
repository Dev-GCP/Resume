import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-gray-800 bg-cyber-black text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Hardik Garg — All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#about" className="hover:text-cyber-blue transition-colors">About</a>
                <a href="#skills" className="hover:text-cyber-blue transition-colors">Skills</a>
                <a href="#projects" className="hover:text-cyber-blue transition-colors">Projects</a>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
