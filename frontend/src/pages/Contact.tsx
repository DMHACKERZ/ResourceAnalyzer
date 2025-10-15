// src/pages/Contact.tsx
import React from 'react';
import { GlobeIcon, LinkedInIcon, GitHubIcon, EmailIcon } from '../components/Icons';

const contactMethods = [
  {
    name: 'Portfolio',
    handle: 'dm-portfolio17.vercel.app',
    href: 'https://dm-portfolio17.vercel.app',
    icon: <GlobeIcon />,
  },
  {
    name: 'LinkedIn',
    handle: 'debraj-mistry',
    href: 'https://www.linkedin.com/in/debraj-mistry/',
    icon: <LinkedInIcon />,
  },
  {
    name: 'GitHub',
    handle: 'DMHACKERZ',
    href: 'https://github.com/DMHACKERZ',
    icon: <GitHubIcon />,
  },
  {
    name: 'Email',
    handle: 'debrajmistry0fficial@gmail.com',
    href: 'mailto:debrajmistry0fficial@gmail.com',
    icon: <EmailIcon />,
  },
];

const Contact = () => {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-full max-w-4xl text-gray-200 animate-fade-in border border-white/10">
      <h1 className="text-4xl font-bold text-center text-pink-400 mb-4 [text-shadow:_0_0_10px_rgb(236_72_153_/_50%)]">Get in Touch</h1>
      <p className="text-center text-gray-300 mb-12">
        Have a question, suggestion, or just want to connect? Here’s how you can reach the developer, Debraj Mistry.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contactMethods.map((method) => (
          <a
            key={method.name}
            href={method.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-black/20 p-6 rounded-xl border border-white/10 hover:border-pink-500 hover:bg-pink-500/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black/30 rounded-full flex items-center justify-center text-2xl text-gray-300 border border-white/10 group-hover:text-pink-400">
                {method.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{method.name}</h3>
                <p className="text-gray-400 group-hover:text-pink-300 transition-colors">{method.handle}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Contact;