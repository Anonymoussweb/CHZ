import { useEffect, useState } from "react";
import type { Quote } from "./data";

/** Number of decimal places used by a formatted price string. */
function decimalsOf(price: string): number {
  const dot = price.indexOf(".");
  return dot === -1 ? 0 : price.length - dot - 1;
}

/**
 * Takes a static list of quotes and returns a copy whose prices/changes tick
 * on a timer, so the market list looks like a live feed. Re-seeds whenever the
 * source list changes (e.g. switching category tabs).
 */
export default function useLiveQuotes(base: Quote[], intervalMs = 1500): Quote[] {
  const [quotes, setQuotes] = useState<Quote[]>(base);

  useEffect(() => {
    setQuotes(base);
  }, [base]);

  useEffect(() => {
    const id = setInterval(() => {
      setQuotes((prev) =>
        prev.map((q) => {
          const decimals = decimalsOf(q.price);
          const priceNum = parseFloat(q.price);
          if (!Number.isFinite(priceNum)) return q;

          // Random walk of roughly ±0.12% per tick.
          const volatility = Math.max(priceNum * 0.0012, 1e-7);
          const delta = (Math.random() - 0.5) * 2 * volatility;
          const nextPrice = Math.max(priceNum + delta, 1e-8);

          // Nudge the 24h change a touch in the direction of the move.
          const changeStep = (delta >= 0 ? 1 : -1) * Math.random() * 0.06;
          let nextChange = q.change + changeStep;
          nextChange = Math.max(-9.99, Math.min(9.99, nextChange));

          return {
            ...q,
            price: nextPrice.toFixed(decimals),
            change: Math.round(nextChange * 100) / 100,
          };
        })
      );
    }, intervalMs);

    return () => clearInterval(id);
  }, [intervalMs]);

  return quotes;
}
