export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  enabled: boolean;
}

export interface APIKeys {
  openai: string;
  gemini: string;
  anthropic: string;
}

export interface AnalysisResult {
  coin: string;
  symbol: string;
  confidence: number;
  explanation: string;
  expectedReturn: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  timeframe: string;
}

export interface MarketData {
  prices: number[];
  volumes: number[];
  timestamps: number[];
}