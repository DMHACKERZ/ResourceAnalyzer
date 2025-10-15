
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeLinkStyle = {
    color: '#f472b6', 
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/50 backdrop-blur-lg border-b border-white/10 shadow-lg z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="text-3xl">🧠</span>
          ResourceAnalyzer
        </NavLink>

        {/* Desktop Menu (Visible on medium screens and up) */}
        <div className="hidden md:flex items-center space-x-6 text-gray-300">
          <NavLink to="/" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-pink-400 transition-colors">Home</NavLink>
          <NavLink to="/about" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-pink-400 transition-colors">About</NavLink>
          <NavLink to="/guide" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-pink-400 transition-colors">User Guide</NavLink>
          <NavLink to="/contact" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-pink-400 transition-colors">Contact</NavLink>
        </div>

        {/* Hamburger Button (Visible on small screens) */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white text-3xl">
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu (Dropdown) */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900/80 backdrop-blur-lg py-4">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="block text-center text-gray-300 py-2 hover:text-pink-400">Home</NavLink>
          <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className="block text-center text-gray-300 py-2 hover:text-pink-400">About</NavLink>
          <NavLink to="/guide" onClick={() => setIsMenuOpen(false)} className="block text-center text-gray-300 py-2 hover:text-pink-400">User Guide</NavLink>
          <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-center text-gray-300 py-2 hover:text-pink-400">Contact</NavLink>
        </div>
      )}
    </header>
  );
};

export default Header;