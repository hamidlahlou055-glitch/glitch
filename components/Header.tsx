
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center md:items-start">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">PromptCraft Pro</h1>
      </div>
      <p className="mt-2 text-slate-400 text-center md:text-left">
        The workspace for engineering perfect prompts for Gemini and other LLMs.
      </p>
    </header>
  );
};
