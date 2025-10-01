
import React, { useState } from 'react';

interface TermInputProps {
  onSearch: (term: string) => void;
}

const TermInput: React.FC<TermInputProps> = ({ onSearch }) => {
  const [term, setTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(term);
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 bg-gray-700 p-2 rounded-lg shadow-lg shadow-black/30">
      <input
        id="term-input"
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Enter a medical term..."
        className="w-full px-4 py-2 text-lg bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
      >
        Explain
      </button>
    </form>
  );
};

export default TermInput;