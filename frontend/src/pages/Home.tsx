// src/pages/Home.tsx
import React, { useState } from 'react';
import InputSection from '../components/InputSection';
import ProcessingSection from '../components/ProcessingSection';
import ResultsSection from '../components/ResultsSection';
import { processUrl, processFile, processText, processVideoFile } from '../services/api';

type View = 'input' | 'processing' | 'results';
type InputType = 'video' | 'document' | 'url' | 'text' | null;

const Home = () => {
  const [currentView, setCurrentView] = useState<View>('input');
  const [loadingMessage, setLoadingMessage] = useState<string>('Processing your content...');
  const [resultsData, setResultsData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

const handleGenerate = async (inputType: InputType, data: string | File) => {
    setCurrentView('processing');
    setErrorMessage('');
    setResultsData(null);
    try {
      let response;
      if (inputType === 'url' && typeof data === 'string') {
        setLoadingMessage('Downloading & Processing Video...');
        response = await processUrl(data);
      } else if (inputType === 'document' && data instanceof File) {
        setLoadingMessage('Uploading & Processing Document...');
        response = await processFile(data);
      } else if (inputType === 'video' && data instanceof File) {
        setLoadingMessage('Uploading & Processing Video...');
        response = await processVideoFile(data);
      } else if (inputType === 'text' && typeof data === 'string') {
        setLoadingMessage('Processing Text...');
        response = await processText(data);
      } else {
        throw new Error('Selected input type is not yet supported.');
      }
      setResultsData(response);
      setCurrentView('results');
    } catch (error: any) {
      const message = error.response?.data?.detail || 'An unknown error occurred. Please try again.';
      setErrorMessage(message);
      setCurrentView('input');
    }
  };

  const handleBack = () => {
    setCurrentView('input');
    setResultsData(null);
    setErrorMessage('');
  };

  const renderView = () => {
    switch (currentView) {
      case 'processing':
        return <ProcessingSection message={loadingMessage} />;
      case 'results':
        return <ResultsSection data={resultsData} onBack={handleBack} />;
      case 'input':
      default:
        return (
          <>
            {errorMessage && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg mb-6 w-full max-w-5xl animate-fade-in">
                <p><strong>Error:</strong> {errorMessage}</p>
              </div>
            )}
            <InputSection onGenerate={handleGenerate} setLoadingMessage={setLoadingMessage} />
          </>
        );
    }
  };

  return (
    <main className="w-full flex-grow flex flex-col items-center justify-center">
      {renderView()}
    </main>
  );
};

export default Home;