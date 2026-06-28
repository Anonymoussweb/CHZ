import type { UTCTimestamp } from "lightweight-charts";

/**
 * Static config + a deterministic candle generator for the Trade screen.
 * Replace `generateCandles` with a live feed later.
 */

export interface Candle {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const SYMBOL = "BTC/USDT";
export const LAST_PRICE = "60294.29";
export const CHANGE_PERCENT = 0.33;

export const TIMEFRAMES = [
  "Time Sharing",
  "1 Min",
  "5 Min",
  "15 Min",
  "30 Min",
  "1d",
  "1week",
  "Month",
];

export const DURATIONS = ["60s", "120s", "180s", "300s"];

export const PERCENT_PRESETS = [1, 50, 75, 100];

export const ORDER_TABS = ["Delivery Order", "Historical Orders", "Invited Me", "Invited"];

export const HISTORY_DATE_RANGE = "2026/06/25 - 2026/06/28";

export interface HistoricalOrder {
  id: string;
  direction: "PUT" | "CALL";
  symbol: string;
  duration: string;
  timePeriod: string;
  profitAndLoss: string;
  rateOfReturn: string;
  orderQuantity: string;
  transactions: string;
  openingPrice: string;
  settlementPrice: string;
  orderTime: string;
}

export const HISTORICAL_ORDERS: HistoricalOrder[] = [
  {
    id: "o1",
    direction: "PUT",
    symbol: "XAUUSD",
    duration: "60s",
    timePeriod: "19:59 ~ 20:00",
    profitAndLoss: "7.21",
    rateOfReturn: "54.24%",
    orderQuantity: "13.3",
    transactions: "13.3",
    openingPrice: "4013.62",
    settlementPrice: "4012.265",
    orderTime: "2026-06-25 19:59:05",
  },
  {
    id: "o2",
    direction: "CALL",
    symbol: "XAUUSD",
    duration: "60s",
    timePeriod: "15:59 ~ 16:00",
    profitAndLoss: "6.92",
    rateOfReturn: "52.29%",
    orderQuantity: "13.23",
    transactions: "13.23",
    openingPrice: "3982.606",
    settlementPrice: "3984.389",
    orderTime: "2026-06-25 15:59:05",
  },
];

/**
 * Produces a believable BTC-style candle series (a dip then a rally, like the
 * reference design). Deterministic so the chart is stable across renders.
 */
export function generateCandles(count = 60): Candle[] {
  const candles: Candle[] = [];
  // Start an hour ago, one candle per minute.
  const startTime = Math.floor(Date.now() / 1000) - count * 60;
  let price = 60230;
  let seed = 42;

  // Simple seeded PRNG for repeatable noise.
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < count; i++) {
    // Bias: gentle dip in the first third, steady climb afterwards.
    const trend = i < count / 3 ? -8 : 14;
    const open = price;
    const move = (rand() - 0.45) * 40 + trend;
    const close = open + move;
    const high = Math.max(open, close) + rand() * 18;
    const low = Math.min(open, close) - rand() * 18;
    const volume = Math.round(120 + rand() * 900);

    candles.push({
      time: (startTime + i * 60) as UTCTimestamp,
      open: round(open),
      high: round(high),
      low: round(low),
      close: round(close),
      volume,
    });

    price = close;
  }

  return candles;
}

const round = (n: number) => Math.round(n * 100) / 100;
