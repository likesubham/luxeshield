
import React from 'react';

interface InfoPageProps {
  title: string;
  content: React.ReactNode;
  onBack: () => void;
}

export const InfoPage: React.FC<InfoPageProps> = ({ title, content, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 animate-in fade-in duration-500">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-blue-600 font-medium mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Shop
      </button>
      
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 tracking-tight">{title}</h1>
      
      <div className="prose prose-slate prose-lg max-w-none">
        {content}
      </div>
    </div>
  );
};
