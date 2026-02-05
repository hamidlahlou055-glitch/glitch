
import React from 'react';
import { PromptHistoryItem, AppMode } from '../types';

interface HistorySidebarProps {
  history: PromptHistoryItem[];
  onSelect: (item: PromptHistoryItem) => void;
  onClear: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onSelect, onClear }) => {
  return (
    <aside className="w-full md:w-72 bg-slate-900 border-r border-slate-800 flex flex-col h-auto md:h-screen shrink-0">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <h2 className="font-bold text-slate-200">History</h2>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="text-xs text-slate-500 hover:text-red-400 transition-colors"
          >
            Clear
          </button>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {history.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm text-slate-600">No history yet</p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className="w-full text-left p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-1 h-full ${item.mode === AppMode.OPTIMIZER ? 'bg-indigo-500' : 'bg-purple-500'}`} />
              <div className="flex items-start gap-2">
                <span className="text-xs mt-0.5">{item.mode === AppMode.OPTIMIZER ? '⚡' : '🔮'}</span>
                <p className="text-sm text-slate-300 font-medium line-clamp-2 group-hover:text-white transition-colors">
                  {item.input}
                </p>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1 ml-5">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </button>
          ))
        )}
      </div>
      
      <div className="p-6 border-t border-slate-800">
        <div className="p-4 bg-indigo-600/10 rounded-xl border border-indigo-500/20">
          <p className="text-xs text-indigo-300 leading-snug">
            Mode Toggle: Switch between <strong>Prompt Engineering</strong> and <strong>Astrological Analysis</strong>.
          </p>
        </div>
      </div>
    </aside>
  );
};
