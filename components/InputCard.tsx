import React, { useState } from 'react';
import { resolveDomain, ipToBinary, ipToInteger } from '../services/dns';
import { IPResult } from '../types';

interface InputCardProps {
  onResult: (result: IPResult) => void;
  onError: (msg: string) => void;
  onLoading: (isLoading: boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ onResult, onError, onLoading }) => {
  const [domain, setDomain] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;

    onLoading(true);
    onError('');

    try {
      const { ipv4, ipv6 } = await resolveDomain(domain);
      
      if (ipv4 || ipv6) {
        const binary = ipv4 ? ipToBinary(ipv4) : null;
        const integer = ipv4 ? ipToInteger(ipv4) : null;
        
        onResult({
          domain,
          ipv4,
          ipv6,
          binary,
          integer,
          timestamp: Date.now()
        });
      } else {
        onError(`Could not resolve any IP records for ${domain}. Please check the domain name.`);
      }
    } catch (err) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const _unused = err; 
        onError("An unexpected error occurred during DNS lookup.");
    } finally {
      onLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-slate-900 rounded-lg border border-slate-800 p-2 shadow-2xl">
          <div className="flex-shrink-0 pl-4 pr-3 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h12" />
            </svg>
          </div>
          <input
            type="text"
            className="w-full bg-transparent text-white placeholder-slate-500 text-lg border-none focus:ring-0 px-2 py-3 font-mono"
            placeholder="enter-domain.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
          <button
            type="submit"
            className="flex-shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-3 px-6 rounded-md transition-all duration-200 transform hover:scale-105"
          >
            Resolve IP
          </button>
        </div>
      </form>
    </div>
  );
};