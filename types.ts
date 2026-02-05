
export interface PromptResult {
  simple: string;
  aiStudio: string;
  advanced: string;
  reasoning: string;
}

export interface HoroscopeResult {
  zodiacSign: string;
  personality: string;
  compatibility: string;
  career: string;
  dailyOutlook: string;
  luckyElements: {
    color: string;
    number: string;
    stone: string;
  };
}

export enum AppMode {
  OPTIMIZER = 'optimizer',
  HOROSCOPE = 'horoscope'
}

export interface PromptHistoryItem {
  id: string;
  timestamp: number;
  input: string;
  mode: AppMode;
  results: PromptResult | HoroscopeResult;
}
