
import React, { useState } from 'react';
import { PromptResult } from '../types';

interface PromptDisplayProps {
  results: PromptResult;
}

export const PromptDisplay: React.FC<PromptDisplayProps> = ({ results }) => {
  const [activeTab, setActiveTab] = useState<'aiStudio' | 'simple' | 'advanced'>('aiStudio');
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: 'aiStudio', label: 'AI Studio', content: results.aiStudio, color: 'indigo' },
    { id: 'simple', label: 'Simple', content: results.simple, color: 'emerald' },
    { id: 'advanced', label: 'Advanced', content: results.advanced, color: 'amber' },
  ];

  const currentContent = results[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex border-b border-slate-700 bg-slate-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 text-sm font-medium transition-all relative ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="p-6 relative">
          <div className="flex justify-between items-start mb-4">
             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                PROMPT CONTENT
             </span>
             <button
              onClick={handleCopy}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                copied 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600'
              }`}
            >
              {copied ? (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy Prompt
                </>
              )}
            </button>
          </div>
          
          <pre className="w-full bg-slate-950 p-6 rounded-xl text-slate-300 font-mono text-sm leading-relaxed whitespace-pre-wrap border border-slate-800 min-h-[200px]">
            {currentContent}
          </pre>
        </div>
      </div>

      <div className="p-5 bg-indigo-900/10 border border-indigo-500/20 rounded-xl">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Optimization Reasoning</h4>
        </div>
        <p className="text-sm text-slate-400 italic">
          {results.reasoning}
        </p>
      </div>
    </div>
  );
};
