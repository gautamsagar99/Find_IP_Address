import React from 'react';
import ReactMarkdown from 'react-markdown'; // Note: In a real env, install react-markdown. For this snippet, I will implement a simple parser or just render text. 
// Since I cannot install new packages, I will format the text simply.

interface ExplanationCardProps {
  explanation: string;
}

export const ExplanationCard: React.FC<ExplanationCardProps> = ({ explanation }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-6 bg-slate-900 border border-purple-500/30 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" className="text-purple-400">
                <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/>
            </svg>
        </div>
      <h3 className="text-purple-400 font-bold mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        Gemini Analysis
      </h3>
      <div className="prose prose-invert prose-sm max-w-none text-slate-300">
         {/* Simple rendering for markdown-like structures from AI */}
         {explanation.split('\n').map((line, i) => (
             <p key={i} className={`mb-2 ${line.startsWith('#') ? 'font-bold text-white' : ''} ${line.startsWith('1.') || line.startsWith('-') ? 'ml-4' : ''}`}>
                 {line.replace(/^#+\s/, '')}
             </p>
         ))}
      </div>
    </div>
  );
};
