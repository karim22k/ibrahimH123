
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 py-6 text-center">
        <h1 className="text-3xl font-bold text-blue-500">
          MedTerm Explainer
        </h1>
        <p className="mt-1 text-slate-400">
          Deconstruct and understand complex medical terminology with AI.
        </p>
      </div>
    </header>
  );
};

export default Header;