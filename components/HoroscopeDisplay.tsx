
import React from 'react';
import { HoroscopeResult } from '../types';

interface HoroscopeDisplayProps {
  results: HoroscopeResult;
}

export const HoroscopeDisplay: React.FC<HoroscopeDisplayProps> = ({ results }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-2xl flex flex-col items-center justify-center text-center shadow-2xl">
        <span className="text-purple-400 text-sm font-bold uppercase tracking-widest mb-2">Your Zodiac Sign</span>
        <h2 className="text-5xl font-black text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
          {results.zodiacSign}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-center">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">Lucky Color</p>
          <p className="text-xl font-bold text-indigo-400">{results.luckyElements.color}</p>
        </div>
        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-center">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">Lucky Number</p>
          <p className="text-xl font-bold text-purple-400">{results.luckyElements.number}</p>
        </div>
        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-center">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">Spirit Stone</p>
          <p className="text-xl font-bold text-amber-400">{results.luckyElements.stone}</p>
        </div>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-6 space-y-8">
          <section>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-purple-500 rounded-full" />
              Personality & Traits (الشخصية)
            </h3>
            <p className="text-slate-300 leading-relaxed text-right md:text-left whitespace-pre-line">{results.personality}</p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-pink-500 rounded-full" />
              Compatibility (التوافق)
            </h3>
            <p className="text-slate-300 leading-relaxed text-right md:text-left whitespace-pre-line">{results.compatibility}</p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
              Career & Finance (المهنة والمال)
            </h3>
            <p className="text-slate-300 leading-relaxed text-right md:text-left whitespace-pre-line">{results.career}</p>
          </section>

          <section className="p-4 bg-indigo-900/20 rounded-xl border border-indigo-500/20">
             <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2">Spiritual Outlook</h3>
             <p className="text-slate-400 italic text-sm">{results.dailyOutlook}</p>
          </section>
        </div>
      </div>
    </div>
  );
};
