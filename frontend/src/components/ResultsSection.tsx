
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

interface QuizItem { question: string; options: string[]; correct: number; explanation: string; }
interface FlashcardItem { front: string; back: string; }
interface ResultsData { title: string; transcription: string; summary: string; notes: string; quiz: QuizItem[]; flashcards: FlashcardItem[]; }
interface ResultsSectionProps { data: ResultsData; onBack: () => void; }
type ActiveTab = 'summary' | 'notes' | 'quiz' | 'flashcards' | 'transcription';


const ResultsSection = ({ data, onBack }: ResultsSectionProps) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('summary');
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>([]);
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [flippedCards, setFlippedCards] = useState<boolean[]>([]);
  
  useEffect(() => {
    if (data?.quiz) setQuizAnswers(new Array(data.quiz.length).fill(null));
    if (data?.flashcards) setFlippedCards(new Array(data.flashcards.length).fill(false));
  }, [data]);

  const handleQuizSelect = (qIndex: number, aIndex: number) => { if (!showQuizResults) { const newAnswers = [...quizAnswers]; newAnswers[qIndex] = aIndex; setQuizAnswers(newAnswers); } };
  const handleFlashcardFlip = (index: number) => { const newFlipped = [...flippedCards]; newFlipped[index] = !newFlipped[index]; setFlippedCards(newFlipped); };
  
  const tabs: { id: ActiveTab; label: string }[] = [ { id: 'summary', label: 'AI Summary' }, { id: 'notes', label: 'Study Notes' }, { id: 'quiz', label: 'Quiz' }, { id: 'flashcards', label: 'Flashcards' }, { id: 'transcription', label: 'Transcription' }, ];

  return (
    <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-2xl shadow-purple-500/20 p-6 md:p-8 w-full max-w-7xl animate-fade-in border border-white/10">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 truncate [text-shadow:_0_0_15px_rgb(255_255_255_/_30%)]" title={data?.title}>{data?.title || 'Your Study Materials'}</h2>
      
      <div className="flex flex-wrap border-b border-white/10 mb-6">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 text-sm md:text-base font-semibold transition-colors duration-300 relative ${activeTab === tab.id ? 'text-pink-400' : 'text-gray-400 hover:text-white'}`}>
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500 rounded-full shadow-[0_0_10px] shadow-pink-500/80"></div>}
          </button>
        ))}
      </div>

      <div className="max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
        {activeTab === 'summary' && <div className="p-4 bg-black/30 rounded-lg text-gray-200 leading-relaxed border border-white/10">{data?.summary || 'No summary available.'}</div>}
        
        
        {activeTab === 'notes' && (
          <div className="p-4 prose prose-invert max-w-none prose-headings:text-pink-400 prose-strong:text-white prose-li:marker:text-pink-400">
            <ReactMarkdown>
              {data?.notes || 'No notes available.'}
            </ReactMarkdown>
          </div>
        )}
        

        {activeTab === 'transcription' && <div className="p-4 text-gray-300 leading-relaxed whitespace-pre-wrap">{data?.transcription || 'No transcription available.'}</div>}
        
        {activeTab === 'quiz' && (
          <div>
            {(data?.quiz || []).map((item, qIndex) => (
              <div key={qIndex} className="bg-black/30 p-6 rounded-lg mb-4 border border-white/10">
                <p className="font-bold text-white mb-4">{qIndex + 1}. {item.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {item.options.map((option, aIndex) => {
                    let optionClass = 'bg-white/10 hover:bg-white/20 ring-1 ring-transparent hover:ring-pink-500';
                    if (!showQuizResults && quizAnswers[qIndex] === aIndex) optionClass = 'bg-pink-500/50 ring-2 ring-pink-400';
                    if (showQuizResults) {
                      if (aIndex === item.correct) optionClass = 'bg-green-500/50 ring-2 ring-green-400';
                      else if (quizAnswers[qIndex] === aIndex) optionClass = 'bg-red-500/50 ring-2 ring-red-400';
                    }
                    return <button key={aIndex} onClick={() => handleQuizSelect(qIndex, aIndex)} className={`p-3 rounded-lg text-left text-gray-200 transition-all duration-300 ${optionClass}`}>{option}</button>;
                  })}
                </div>
                {showQuizResults && <p className="mt-4 p-3 bg-gray-900/50 rounded-lg text-sm text-gray-300 border border-white/10"><strong>Explanation:</strong> {item.explanation}</p>}
              </div>
            ))}
            {!showQuizResults && data?.quiz?.length > 0 && <button onClick={() => setShowQuizResults(true)} className="mt-4 bg-pink-600 px-6 py-2 rounded-full font-semibold hover:bg-pink-700 transition-colors shadow-lg shadow-pink-500/30">Submit Answers</button>}
          </div>
        )}
        {activeTab === 'flashcards' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {(data?.flashcards || []).map((card, index) => (
              <div key={index} className="h-48 [perspective:1000px] cursor-pointer group" onClick={() => handleFlashcardFlip(index)}>
                <div className={`relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] ${flippedCards[index] ? '[transform:rotateY(180deg)]' : ''}`}>
                  <div className="absolute inset-0 bg-black/30 p-4 rounded-xl flex items-center justify-center [backface-visibility:hidden] border border-white/10 group-hover:border-pink-500 group-hover:shadow-lg group-hover:shadow-pink-500/30">
                    <p className="text-center font-semibold text-white">{card.front}</p>
                  </div>
                  <div className="absolute inset-0 bg-purple-900/50 p-4 rounded-xl flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] border border-purple-500">
                     <p className="text-center text-gray-200">{card.back}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={onBack} className="w-full max-w-xs mx-auto mt-8 block bg-gray-600 text-white font-bold py-3 px-6 rounded-full hover:bg-gray-700 transition-colors duration-300">
        Process Another
      </button>
    </div>
  );
};

export default ResultsSection;