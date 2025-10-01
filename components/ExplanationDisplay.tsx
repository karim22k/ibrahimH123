
import React from 'react';
import { TermExplanation, PartType } from '../types';

interface ExplanationDisplayProps {
  explanation: TermExplanation;
}

const partTypeColor: Record<PartType, string> = {
  'Prefix': 'bg-blue-900/50 text-blue-300',
  'Root': 'bg-green-900/50 text-green-300',
  'Combining Form': 'bg-green-900/50 text-green-300',
  'Suffix': 'bg-red-900/50 text-red-300',
};

const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ explanation }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-blue-400 break-words">{explanation.term}</h2>
      
      <div className="mt-6">
        <h3 className="font-semibold text-lg text-slate-300 mb-3">Component Breakdown:</h3>
        <ul className="space-y-3">
          {explanation.breakdown.map((item, index) => (
            <li key={index} className="flex items-center bg-gray-700 p-3 rounded-md">
              <span className={`px-2 py-1 text-xs font-bold rounded-full ${partTypeColor[item.type]}`}>
                {item.type}
              </span>
              <span className="ml-4 font-mono text-lg text-slate-100">{item.part}</span>
              <span className="ml-auto text-slate-400 text-right">{item.meaning}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700">
        <h3 className="font-semibold text-lg text-slate-300 mb-2">Overall Meaning:</h3>
        <p className="text-slate-400 leading-relaxed">{explanation.overallMeaning}</p>
      </div>
    </div>
  );
};

export default ExplanationDisplay;