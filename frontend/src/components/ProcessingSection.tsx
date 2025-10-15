import React from 'react';

interface ProcessingSectionProps {
  message: string;
}

const ProcessingSection = ({ message }: ProcessingSectionProps) => {

  const stages = [
    'Validating input...',
    'Downloading video...',
    'Extracting audio...',
    'Transcribing audio...',
    'Generating summary...',
    'Creating study notes...',
    'Building quiz...',
    'Making flashcards...',
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-full max-w-2xl text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-pink-500 mx-auto mb-6"></div>
      <h2 className="text-3xl font-bold text-white mb-4">Processing Your Content</h2>
      
      
      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-2.5 rounded-full animate-pulse"></div>
      </div>
      
      <p className="text-lg text-gray-300">{message}</p>
    </div>
  );
};

export default ProcessingSection;