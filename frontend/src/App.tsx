// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import UserGuide from './pages/UserGuide';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      {/* Background and main layout */}
      <div className="bg-gray-900 min-h-screen flex flex-col items-center text-white font-sans">
        <Header />
        
        {/* Main content area that will switch between pages */}
        <div className="flex-grow w-full container mx-auto px-4 md:px-6 pt-24 pb-12 flex items-center justify-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/guide" element={<UserGuide />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;