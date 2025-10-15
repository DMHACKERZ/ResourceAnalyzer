// src/pages/About.tsx
import React from 'react';

const About = () => {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-full max-w-4xl text-gray-200 animate-fade-in">
      <h1 className="text-4xl font-bold text-center text-pink-400 mb-6">About ResourceAnalyzer</h1>
      <p className="text-lg mb-4">
        ResourceAnalyzer is a powerful AI-driven tool designed to transform educational content into effective study materials. Whether you have a video lecture, a PDF textbook chapter, or a detailed presentation, my application can process it and generate:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-6 pl-4">
        <li>Accurate transcriptions of audio and video content.</li>
        <li>Concise, easy-to-digest summaries of key topics.</li>
        <li>Structured, hierarchical study notes in Markdown format.</li>
        <li>Interactive multiple-choice quizzes to test your knowledge.</li>
        <li>Digital flashcards for quick revision of key terms and concepts.</li>
      </ul>
      <p className="text-lg mb-8">
        Built with a modern tech stack and leveraging cutting-edge AI models, ResourceAnalyzer aims to make learning more efficient and accessible for everyone.
      </p>
      <div className="text-center">
        <a 
          href="https://dm-portfolio17.vercel.app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          About the Developer
        </a>
      </div>
    </div>
  );
};

export default About;