
import React from 'react';
import { Link } from 'react-router-dom';
import { GlobeIcon, LinkedInIcon, GitHubIcon, EmailIcon } from './Icons';

const Footer = () => {
  const socialLinks = [
    { href: 'https://dm-portfolio17.vercel.app', icon: <GlobeIcon />, label: 'Portfolio' },
    { href: 'https://www.linkedin.com/in/debraj-mistry/', icon: <LinkedInIcon />, label: 'LinkedIn' },
    { href: 'https://github.com/DMHACKERZ', icon: <GitHubIcon />, label: 'GitHub' },
    { href: 'mailto:debrajmistry0fficial@gmail.com', icon: <EmailIcon />, label: 'Email' },
  ];

  return (
    <footer className="w-full bg-gray-900/50 border-t border-white/10 mt-20 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">ResourceAnalyzer</h3>
            <p className="text-gray-400">
              An AI-powered tool to transform lectures and documents into effective study materials.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-pink-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-pink-400 transition-colors">About</Link></li>
              <li><Link to="/guide" className="text-gray-400 hover:text-pink-400 transition-colors">User Guide</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-pink-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Connect with the Developer</h3>
            <p className="text-gray-400 mb-4">Designed & Built by Debraj Mistry</p>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map(link => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={link.label}
                  className="p-2 bg-black/20 border border-white/10 rounded-full text-gray-300 hover:bg-pink-500/20 hover:border-pink-500 hover:text-pink-400 transition-all"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ResourceAnalyzer. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;