import React, { useState, useCallback } from 'react';
import { InputCard } from './components/InputCard';
import { ResultCard } from './components/ResultCard';
import { ExplanationCard } from './components/ExplanationCard';
import { IPResult, GeminiExplanationState } from './types';
import { explainIpConversion } from './services/gemini';

const App: React.FC = () => {
  const [result, setResult] = useState<IPResult | null>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [aiState, setAiState] = useState<GeminiExplanationState>({
    loading: false,
    text: null,
    error: null,
  });

  const handleResult = (newResult: IPResult) => {
    setResult(newResult);
    setError('');
    // Reset AI state when a new search happens
    setAiState({ loading: false, text: null, error: null });
  };

  const handleExplain = useCallback(async () => {
    if (!result || !result.ipv4 || !result.binary || result.integer === null) return;
    
    setAiState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      // Pass integer to the explanation service
      const explanation = await explainIpConversion(result.ipv4, result.binary, result.integer);
      setAiState({ loading: false, text: explanation, error: null });
    } catch (err) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const _unused = err;
        setAiState({ loading: false, text: null, error: 'Failed to fetch explanation.' });
    }
  }, [result]);

  return (
    <div className="min-h-screen flex flex-col items-center py-20 px-4 bg-[#020617] relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <header className="relative z-10 text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 tracking-tight">
          IP Resolver
        </h1>
        <p className="text-slate-400 text-lg max-w-lg mx-auto">
          Resolve standard domains to IPv4, Decimal Integer, and IPv6 addresses instantly.
        </p>
      </header>

      <main className="w-full relative z-10 flex flex-col items-center">
        <InputCard 
            onResult={handleResult} 
            onError={setError} 
            onLoading={setLoading} 
        />

        {loading && (
            <div className="mt-8 flex flex-col items-center text-slate-500 animate-pulse">
                <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
                <p>Resolving DNS Records...</p>
            </div>
        )}

        {error && (
            <div className="w-full max-w-2xl bg-red-500/10 border border-red-500/50 text-red-400 px-6 py-4 rounded-xl flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
            </div>
        )}

        {result && !loading && (
            <>
                <ResultCard 
                    result={result} 
                    onExplain={handleExplain} 
                    isExplaining={aiState.loading} 
                />
                
                {aiState.text && (
                    <ExplanationCard explanation={aiState.text} />
                )}
            </>
        )}
      </main>

      <footer className="mt-auto pt-20 text-slate-600 text-sm">
        <p>© {new Date().getFullYear()} IP & Binary Resolver. Powered by Google Gemini & Public DNS.</p>
      </footer>
    </div>
  );
};

export default App;