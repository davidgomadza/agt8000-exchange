import type { Token, Balance } from './types';

export const TOKENS: Token[] = [
  { symbol: 'AGT', name: 'Agora Token' },
  { symbol: 'S96t', name: 'Stabiliti 96' },
  { symbol: 'BTCYT', name: 'Bitcoin Yield' },
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'GTPS', name: 'Global Trading' },
  { symbol: 'AGOLD', name: 'Agora Gold' },
];

export const INITIAL_BALANCES: Balance = {
  AGT: 1000,
  S96t: 500,
  BTCYT: 10,
  BTC: 0.5,
  GTPS: 10000,
  AGOLD: 25,
};

export const EXCHANGE_RATES: Record<string, Record<string, number>> = {
  AGT: { S96t: 1.5, BTCYT: 0.05, BTC: 0.00002, GTPS: 10, AGOLD: 0.01 },
  S96t: { AGT: 0.67, BTCYT: 0.033, BTC: 0.000013, GTPS: 6.67, AGOLD: 0.0067 },
  BTCYT: { AGT: 20, S96t: 30, BTC: 0.0004, GTPS: 200, AGOLD: 0.2 },
  BTC: { AGT: 50000, S96t: 75000, BTCYT: 2500, GTPS: 500000, AGOLD: 500 },
  GTPS: { AGT: 0.1, S96t: 0.15, BTCYT: 0.005, BTC: 0.000002, AGOLD: 0.001 },
  AGOLD: { AGT: 100, S96t: 150, BTCYT: 5, BTC: 0.002, GTPS: 1000 },
};
