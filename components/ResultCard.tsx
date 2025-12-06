import React from 'react';
import { IPResult } from '../types';

interface ResultCardProps {
  result: IPResult;
  onExplain: () => void;
  isExplaining: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onExplain, isExplaining }) => {
  const copyToClipboard = (text: string | null | number) => {
    if (text) navigator.clipboard.writeText(text.toString());
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">{result.domain}</h2>
          <p className="text-slate-400 text-sm">Resolution Result</p>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Resolved
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-800">
        
        {/* IPv4 / Integer / Binary Section */}
        <div className="bg-slate-900 p-6 flex flex-col gap-6">
          
          {/* Standard IPv4 */}
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">Standard IPv4</p>
            {result.ipv4 ? (
               <div className="flex justify-between items-center">
                  <p className="text-xl font-mono text-cyan-400 font-bold">{result.ipv4}</p>
                  <button onClick={() => copyToClipboard(result.ipv4)} className="text-slate-600 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg></button>
               </div>
            ) : <p className="text-slate-600 font-mono">N/A</p>}
          </div>

          {/* Decimal Integer */}
          <div>
            <p className="text-xs uppercase tracking-wider text-orange-400/80 font-bold mb-1">Decimal Integer</p>
            {result.integer ? (
               <div className="flex justify-between items-center">
                  <p className="text-lg font-mono text-orange-200 font-bold">{result.integer}</p>
                   <button onClick={() => copyToClipboard(result.integer)} className="text-slate-600 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg></button>
               </div>
            ) : <p className="text-slate-600 font-mono">N/A</p>}
             <p className="text-[10px] text-slate-500 mt-1">Machine-readable format (Big Endian)</p>
          </div>

          {/* Binary */}
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">32-bit Binary</p>
            {result.binary ? (
              <p className="text-xs font-mono text-cyan-200/50 break-all leading-relaxed tracking-widest bg-black/20 p-2 rounded border border-slate-800">
                {result.binary}
              </p>
            ) : <p className="text-slate-600 font-mono">N/A</p>}
          </div>

        </div>

        {/* IPv6 Section */}
        <div className="bg-slate-900 p-6 flex flex-col justify-between group">
          <div>
            <p className="text-xs uppercase tracking-wider text-purple-400 font-bold mb-2">IPv6 Address</p>
            {result.ipv6 ? (
              <p className="text-lg font-mono text-purple-200 font-medium break-all">{result.ipv6}</p>
            ) : (
              <p className="text-lg text-slate-600 font-mono">Not Available</p>
            )}
          </div>
          {result.ipv6 && (
            <button 
               onClick={() => copyToClipboard(result.ipv6)}
               className="mt-4 text-xs text-slate-500 hover:text-white transition-colors flex items-center gap-1 self-start"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy IPv6
            </button>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
        {result.ipv4 && (
          <button
            onClick={onExplain}
            disabled={isExplaining}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white 
              ${isExplaining ? 'bg-slate-700 cursor-wait' : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-purple-500/20' } 
              transition-all duration-200`}
          >
            {isExplaining ? (
               <>
                 <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Analyzing Number...
               </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                </svg>
                Explain Conversion
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};