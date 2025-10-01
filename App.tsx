
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import TermInput from './components/TermInput';
import ExplanationDisplay from './components/ExplanationDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import { explainTerm } from './services/geminiService';
import { TermExplanation } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [explanation, setExplanation] = useState<TermExplanation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (term: string) => {
    if (!term) {
      setError('Please enter a medical term.');
      setExplanation(null);
      return;
    }
    
    setIsLoading(true);
    setExplanation(null);
    setError(null);

    try {
      const result = await explainTerm(term);
      setExplanation(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleExampleClick = (term: string) => {
    const inputElement = document.getElementById('term-input') as HTMLInputElement;
    if(inputElement) {
        inputElement.value = term;
    }
    handleSearch(term);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-200">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <TermInput onSearch={handleSearch} />
          <div className="text-center mt-4 text-sm text-slate-400">
            <p>
              Try an example:
              <button onClick={() => handleExampleClick('hyperlipoproteinemia')} className="ml-2 text-blue-400 hover:underline hover:text-blue-300">hyperlipoproteinemia</button>,
              <button onClick={() => handleExampleClick('gastroenterostomy')} className="ml-2 text-blue-400 hover:underline hover:text-blue-300">gastroenterostomy</button>,
              <button onClick={() => handleExampleClick('pericarditis')} className="ml-2 text-blue-400 hover:underline hover:text-blue-300">pericarditis</button>
            </p>
          </div>
          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} />}
            {explanation && <ExplanationDisplay explanation={explanation} />}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-xs text-slate-500">
        <p>Powered by AI | Designed for Medical Professionals & Students</p>
      </footer>
    </div>
  );
};

export default App;