// src/pages/UserGuide.tsx
import React from 'react';

const steps = [
  {
    step: 1,
    icon: '👆',
    title: 'Choose Your Input Method',
    description: 'Select one of the four input cards. You can upload a video or document, paste a video URL from sites like YouTube, or type/paste text directly.',
  },
  {
    step: 2,
    icon: '⚙️',
    title: 'Provide Your Content',
    description: 'If you choose a file upload, a file selection dialog will open. For a URL or direct text, an input box will appear. Fill in the required content.',
  },
  {
    step: 3,
    icon: '🚀',
    title: 'Generate Study Materials',
    description: 'Click the "Generate Study Materials" button. The application will switch to a processing screen while the backend downloads, transcribes, and analyzes your content.',
  },
  {
    step: 4,
    icon: '📚',
    title: 'Explore Your Results',
    description: 'Once complete, you will be taken to the results page. Use the tabs to navigate between the AI Summary, detailed Study Notes, an interactive Quiz, digital Flashcards, and the full Transcription.',
  },
];

const UserGuide = () => {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-full max-w-4xl text-gray-200 animate-fade-in border border-white/10">
      <h1 className="text-4xl font-bold text-center text-pink-400 mb-8 [text-shadow:_0_0_10px_rgb(236_72_153_/_50%)]">How It Works</h1>
      <div className="space-y-8">
        {steps.map((item) => (
          <div key={item.step} className="flex items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 bg-black/20 rounded-full flex items-center justify-center text-3xl border-2 border-pink-500 shadow-lg shadow-pink-500/30">
              {item.icon}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white mb-2">Step {item.step}: {item.title}</h2>
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserGuide;