
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  placeholder?: string;
  buttonText?: string;
  accentColor?: 'indigo' | 'purple';
}

export const PromptInput: React.FC<PromptInputProps> = ({ 
  value, 
  onChange, 
  onSubmit, 
  isLoading, 
  placeholder,
  buttonText = "Generate",
  accentColor = "indigo"
}) => {
  const bgClass = accentColor === 'indigo' ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30';
  const ringClass = accentColor === 'indigo' ? 'focus:ring-indigo-500' : 'focus:ring-purple-500';

  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl shadow-xl backdrop-blur-sm">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        Input Text
      </label>
      <textarea
        className={`w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-100 placeholder-slate-500 focus:ring-2 ${ringClass} focus:border-transparent outline-none transition-all resize-none font-sans`}
        placeholder={placeholder || "Enter text here..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className={`px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
            isLoading || !value.trim()
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
              : `${bgClass} text-white shadow-lg`
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            buttonText
          )}
        </button>
      </div>
    </div>
  );
};
