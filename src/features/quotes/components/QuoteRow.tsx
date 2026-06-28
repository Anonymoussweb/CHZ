import { useEffect, useRef, useState } from "react";
import type { Quote } from "../data";

interface QuoteRowProps {
  quote: Quote;
}

const formatChange = (change: number) =>
  `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`;

/**
 * One market row: symbol + volume, latest price, and the 24h change badge.
 * Briefly flashes green/red whenever the live price ticks.
 */
export default function QuoteRow({ quote }: QuoteRowProps) {
  const up = quote.change >= 0;
  const prevPrice = useRef(quote.price);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const prev = parseFloat(prevPrice.current);
    const next = parseFloat(quote.price);
    if (Number.isFinite(prev) && Number.isFinite(next) && next !== prev) {
      setFlash(next > prev ? "up" : "down");
      const timer = setTimeout(() => setFlash(null), 400);
      prevPrice.current = quote.price;
      return () => clearTimeout(timer);
    }
    prevPrice.current = quote.price;
  }, [quote.price]);

  return (
    <div className="grid grid-cols-3 items-center border-b border-white/5 py-3.5">
      <div className="min-w-0">
        <p className="text-base font-semibold text-white">{quote.symbol}</p>
        <p className="mt-1 text-[11px] text-gray-500">VOL {quote.volume}</p>
      </div>

      <p
        className={[
          "text-base font-semibold tabular-nums transition-colors duration-300",
          flash === "up"
            ? "text-green-400"
            : flash === "down"
              ? "text-red-400"
              : up
                ? "text-green-500"
                : "text-red-500",
        ].join(" ")}
      >
        {quote.price}
      </p>

      <div className="flex justify-end">
        <span
          className={[
            "min-w-[72px] rounded-full px-3 py-1.5 text-center text-sm font-semibold text-white",
            up ? "bg-green-500" : "bg-rose-500",
          ].join(" ")}
        >
          {formatChange(quote.change)}
        </span>
      </div>
    </div>
  );
}
