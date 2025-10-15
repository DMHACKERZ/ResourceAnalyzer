// src/components/InputSection.tsx
import React, { useState, useRef } from 'react';

type InputType = 'video' | 'document' | 'url' | 'text' | null;

interface InputSectionProps {
  onGenerate: (inputType: InputType, data: string | File) => void;
  setLoadingMessage: (message: string) => void;
}

const InputSection = ({ onGenerate, setLoadingMessage }: InputSectionProps) => {
  const [activeInput, setActiveInput] = useState<InputType>(null);
  const [urlValue, setUrlValue] = useState('');
  const [textValue, setTextValue] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const videoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, type: 'video' | 'document') => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      setActiveInput(type);
    } else {
      setSelectedFile(null);
      if (activeInput === type) setActiveInput(null);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setActiveInput(null);
    if(videoInputRef.current) videoInputRef.current.value = "";
    if(documentInputRef.current) documentInputRef.current.value = "";
  }

  const handleGenerateClick = () => {
    if (!activeInput) return;
    setLoadingMessage('Starting process...');
    if (activeInput === 'url' && urlValue) {
      onGenerate(activeInput, urlValue);
    } else if (activeInput === 'text' && textValue) { 
      onGenerate(activeInput, textValue);
    } else if ((activeInput === 'video' || activeInput === 'document') && selectedFile) {
      onGenerate(activeInput, selectedFile);
    }
  };
  
  const isGenerateDisabled = !activeInput || (activeInput === 'url' && !urlValue) ||(activeInput === 'text' && !textValue) || ((activeInput === 'video' || activeInput === 'document') && !selectedFile);

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-full max-w-5xl animate-fade-in border border-white/10">
      <h2 className="text-3xl font-bold text-center text-pink-400 mb-8 [text-shadow:_0_0_10px_rgb(236_72_153_/_50%)]">
        Choose Your Input Method
      </h2>
      
      <input type="file" ref={videoInputRef} className="hidden" onChange={(e) => handleFileChange(e, 'video')} accept="video/*" />
      <input type="file" ref={documentInputRef} className="hidden" onChange={(e) => handleFileChange(e, 'document')} accept=".pdf,.docx,.pptx" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Cards */}
        <div onClick={() => { clearSelection(); videoInputRef.current?.click(); }} className={`bg-black/20 p-6 rounded-xl text-center cursor-pointer transition-all duration-300 border-2 ${activeInput === 'video' ? 'border-pink-500 scale-105 shadow-lg shadow-pink-500/30' : 'border-transparent hover:border-white/20'}`}>
          <p className="text-5xl mb-3">🎬</p><h3 className="text-lg font-semibold text-white">Upload Video</h3><p className="text-sm text-gray-400">MP4, AVI, MOV</p>
        </div>
        <div onClick={() => { clearSelection(); documentInputRef.current?.click(); }} className={`bg-black/20 p-6 rounded-xl text-center cursor-pointer transition-all duration-300 border-2 ${activeInput === 'document' ? 'border-pink-500 scale-105 shadow-lg shadow-pink-500/30' : 'border-transparent hover:border-white/20'}`}>
          <p className="text-5xl mb-3">📄</p><h3 className="text-lg font-semibold text-white">Upload Document</h3><p className="text-sm text-gray-400">PDF, DOCX, PPTX</p>
        </div>
        <div onClick={() => { clearSelection(); setActiveInput('url'); }} className={`bg-black/20 p-6 rounded-xl text-center cursor-pointer transition-all duration-300 border-2 ${activeInput === 'url' ? 'border-pink-500 scale-105 shadow-lg shadow-pink-500/30' : 'border-transparent hover:border-white/20'}`}>
          <p className="text-5xl mb-3">🔗</p><h3 className="text-lg font-semibold text-white">Video URL</h3><p className="text-sm text-gray-400">YouTube, etc.</p>
        </div>
        <div onClick={() => { clearSelection(); setActiveInput('text'); }} className={`bg-black/20 p-6 rounded-xl text-center cursor-pointer transition-all duration-300 border-2 ${activeInput === 'text' ? 'border-pink-500 scale-105 shadow-lg shadow-pink-500/30' : 'border-transparent hover:border-white/20'}`}>
          <p className="text-5xl mb-3">✍️</p><h3 className="text-lg font-semibold text-white">Direct Text</h3><p className="text-sm text-gray-400">Paste your content</p>
        </div>
      </div>

      {/* Selected File Display */}
      {selectedFile && (activeInput === 'video' || activeInput === 'document') && (
        <div className="my-4 p-3 bg-black/30 rounded-lg flex items-center justify-between animate-fade-in">
            <p className="text-gray-300 truncate">Selected: <span className="font-semibold text-white">{selectedFile.name}</span></p>
            <button onClick={clearSelection} className="text-red-400 hover:text-red-300 text-2xl">&times;</button>
        </div>
      )}

      {activeInput === 'url' && ( <input type="url" value={urlValue} onChange={(e) => setUrlValue(e.target.value)} placeholder="https://youtube.com/watch?v=example" className="w-full p-3 bg-black/30 rounded-lg text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500" /> )}
      {activeInput === 'text' && ( <textarea value={textValue} onChange={(e) => setTextValue(e.target.value)} placeholder="Paste your lecture transcript or notes here..." className="w-full p-3 bg-black/30 rounded-lg text-white placeholder-gray-400 border border-white/20 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-pink-500" /> )}

      <button onClick={handleGenerateClick} className="w-full max-w-md mx-auto mt-8 block bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isGenerateDisabled}>
        Generate Study Materials
      </button>
    </div>
  );
};
export default InputSection;