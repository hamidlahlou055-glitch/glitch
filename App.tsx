
import React, { useState, useEffect } from 'react';
import { PromptResult, HoroscopeResult, PromptHistoryItem, AppMode } from './types';
import { generateOptimizedPrompts, analyzeHoroscope } from './services/geminiService';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { PromptDisplay } from './components/PromptDisplay';
import { HoroscopeDisplay } from './components/HoroscopeDisplay';
import { HistorySidebar } from './components/HistorySidebar';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.OPTIMIZER);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [promptResults, setPromptResults] = useState<PromptResult | null>(null);
  const [horoscopeResults, setHoroscopeResults] = useState<HoroscopeResult | null>(null);
  const [history, setHistory] = useState<PromptHistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('prompt_history_v2');
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('prompt_history_v2', JSON.stringify(history));
  }, [history]);

  const handleAction = async () => {
    if (!userInput.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      if (mode === AppMode.OPTIMIZER) {
        const res = await generateOptimizedPrompts(userInput);
        setPromptResults(res);
        setHoroscopeResults(null);
        addToHistory(userInput, res, AppMode.OPTIMIZER);
      } else {
        const res = await analyzeHoroscope(userInput);
        setHoroscopeResults(res);
        setPromptResults(null);
        addToHistory(userInput, res, AppMode.HOROSCOPE);
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const addToHistory = (input: string, results: any, m: AppMode) => {
    const newItem: PromptHistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      input,
      mode: m,
      results,
    };
    setHistory(prev => [newItem, ...prev.slice(0, 19)]);
  };

  const selectHistoryItem = (item: PromptHistoryItem) => {
    setMode(item.mode);
    setUserInput(item.input);
    if (item.mode === AppMode.OPTIMIZER) {
      setPromptResults(item.results as PromptResult);
      setHoroscopeResults(null);
    } else {
      setHoroscopeResults(item.results as HoroscopeResult);
      setPromptResults(null);
    }
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col md:flex-row bg-[#0b0f1a]">
      <HistorySidebar history={history} onSelect={selectHistoryItem} onClear={() => setHistory([])} />
      
      <main className="flex-1 overflow-y-auto max-h-screen pb-12">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <Header />
          
          <div className="mt-8 flex gap-2 p-1 bg-slate-800/50 rounded-xl w-fit mb-8 border border-slate-700">
            <button 
              onClick={() => {
                setMode(AppMode.OPTIMIZER);
                setUserInput('');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === AppMode.OPTIMIZER ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Prompt Optimizer
            </button>
            <button 
              onClick={() => {
                setMode(AppMode.HOROSCOPE);
                setUserInput('');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === AppMode.HOROSCOPE ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Horoscope Analysis (تحليل الأبراج)
            </button>
          </div>

          <div className="space-y-8">
            <PromptInput 
              value={userInput}
              onChange={setUserInput}
              onSubmit={handleAction}
              isLoading={isLoading}
              placeholder={mode === AppMode.OPTIMIZER ? "Describe your prompt idea..." : "Enter Date of Birth (e.g. 15/11/1990 or Nov 15)..."}
              buttonText={mode === AppMode.OPTIMIZER ? "Optimize Prompt" : "Analyze Date of Birth"}
              accentColor={mode === AppMode.OPTIMIZER ? "indigo" : "purple"}
            />

            {error && <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-sm">{error}</div>}

            {mode === AppMode.OPTIMIZER && promptResults && <PromptDisplay results={promptResults} />}
            {mode === AppMode.HOROSCOPE && horoscopeResults && <HoroscopeDisplay results={horoscopeResults} />}

            {!promptResults && !horoscopeResults && !isLoading && (
              <div className="text-center py-20 opacity-40">
                <div className="text-5xl mb-4">{mode === AppMode.OPTIMIZER ? '✨' : '🔭'}</div>
                <p className="text-lg">
                  {mode === AppMode.OPTIMIZER ? 'Transform your ideas into professional prompts' : 'Enter your date of birth for celestial insights'}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
