/**
 * Static market data for the Quotes screen. Swap for a live feed later — only
 * this file changes. `change` is the 24h percentage (sign = direction) and
 * drives both the badge and the price colour.
 */

export interface Quote {
  symbol: string;
  volume: string;
  price: string;
  change: number;
}

export interface QuoteCategory {
  key: string;
  label: string;
  quotes: Quote[];
}

export const QUOTE_CATEGORIES: QuoteCategory[] = [
  {
    key: "digital",
    label: "Digital Currency",
    quotes: [
      { symbol: "BTC/USDT", volume: "487796011.15", price: "60272.42", change: 0.29 },
      { symbol: "ETH/USDT", volume: "180638659.99", price: "1581.45", change: 0.17 },
      { symbol: "BCH/USDT", volume: "1932558.2", price: "197.19", change: -0.09 },
      { symbol: "DASH/USDT", volume: "1424744.5", price: "33.498", change: -2.22 },
      { symbol: "DOGE/USDT", volume: "16038882.53", price: "0.07487", change: -1.38 },
      { symbol: "DOT/USDT", volume: "1174489.67", price: "0.83", change: -2.58 },
      { symbol: "FIL/USDT", volume: "2021179.49", price: "0.734", change: -1.34 },
      { symbol: "LINK/USDT", volume: "3456789.12", price: "7.041", change: -2.11 },
      { symbol: "ADA/USDT", volume: "9087654.33", price: "0.4521", change: 0.42 },
      { symbol: "SOL/USDT", volume: "5566778.21", price: "142.86", change: 1.07 },
      { symbol: "XRP/USDT", volume: "12345678.9", price: "0.5123", change: -0.55 },
    ],
  },
  {
    key: "forex",
    label: "Forex",
    quotes: [
      { symbol: "EUR/USDT", volume: "65962117.75", price: "1.138354", change: 0.19 },
      { symbol: "GBP/USDT", volume: "87183994.24", price: "1.32", change: 0.09 },
      { symbol: "AUD/USDT", volume: "24768483.44", price: "0.689595", change: -0.06 },
      { symbol: "NZD/USDT", volume: "15698695.96", price: "0.563863", change: -0.07 },
      { symbol: "HKD/USDT", volume: "766386.55", price: "0.12753", change: -0.02 },
      { symbol: "TRY/USDT", volume: "21398.03", price: "0.0212", change: -2.3 },
      { symbol: "BRL/USDT", volume: "1798931.54", price: "0.1929", change: 0.36 },
      { symbol: "INR/USDT", volume: "984352.18", price: "0.01198", change: -0.11 },
      { symbol: "JPY/USDT", volume: "45612378.6", price: "0.006573", change: 0.05 },
      { symbol: "CAD/USDT", volume: "3387219.4", price: "0.731204", change: -0.14 },
    ],
  },
  {
    key: "metals",
    label: "Precious Metals",
    quotes: [
      { symbol: "XAU/USDT", volume: "769637654326948.6", price: "4072.529", change: 1.44 },
      { symbol: "XAG/USDT", volume: "144151867956.79", price: "58.927", change: 2.24 },
      { symbol: "XPT/USDT", volume: "105031565197811.8", price: "1632.778", change: 2.04 },
      { symbol: "XPD/USDT", volume: "56011811555412.5", price: "1211.682", change: 2.02 },
    ],
  },
];
