export interface Token {
  symbol: string;
  name: string;
}

export type Balance = Record<string, number>;

export interface Transaction {
  id: string;
  fromToken: string;
  fromAmount: number;
  toToken: string;
  toAmount: number;
  date: Date;
  fee: number;
}

export interface SwapQuote {
  fromToken: string;
  toToken: string;
  fromAmount: number;
  toAmount: number;
  estimatedFee: number;
  optimalSwapTime: string;
  rate: number;
  timestamp: number;
}

export type SwapExecution = Omit<SwapQuote, 'timestamp' | 'optimalSwapTime'>;
