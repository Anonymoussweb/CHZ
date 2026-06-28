import { useEffect, useState } from "react";
import { Star, ChevronDown, CandlestickChart, Signal } from "lucide-react";
import { SYMBOL, LAST_PRICE, CHANGE_PERCENT } from "../data";
import useDeliveryWindow from "../useDeliveryWindow";

/**
 * Top of the Trade screen: symbol, current price/change and the delivery
 * countdown timer.
 */
export default function TradeHeader() {
  const { countdown, windowTilde } = useDeliveryWindow();
  const [price, setPrice] = useState(parseFloat(LAST_PRICE));
  const [change, setChange] = useState(CHANGE_PERCENT);

  useEffect(() => {
    const id = setInterval(() => {
      // Live ticking price/percentage to match the streaming chart.
      const delta = (Math.random() - 0.5) * 36;
      setPrice((p) => Math.round((p + delta) * 100) / 100);
      setChange((c) => {
        const next = c + (delta >= 0 ? 1 : -1) * Math.random() * 0.05;
        return Math.round(Math.max(-9.99, Math.min(9.99, next)) * 100) / 100;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const up = change >= 0;

  return (
    <div className="px-4 pt-[calc(env(safe-area-inset-top,0px)+1rem)]">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-black">
              <CandlestickChart size={14} />
            </span>
            <span className="text-lg font-bold text-white">{SYMBOL}</span>
          </div>
          <button className="mt-1 flex items-center gap-1 text-sm text-gray-400">
            Delivery
            <ChevronDown size={14} />
          </button>
        </div>
        <button aria-label="Favorite" className="text-gold">
          <Star size={22} />
        </button>
      </div>

      <div className="mt-2 flex items-end justify-between">
        <div>
          <p className={["text-3xl font-bold tabular-nums", up ? "text-green-500" : "text-red-500"].join(" ")}>
            {price.toFixed(2)}
          </p>
          <p className={["mt-1 text-sm font-semibold tabular-nums", up ? "text-green-500" : "text-red-500"].join(" ")}>
            {up ? "+" : ""}
            {change.toFixed(2)}%
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-400">Countdown</p>
          <p className="text-lg font-bold tabular-nums text-white">{countdown}</p>
          <button className="mt-1 flex items-center gap-1 rounded-full border border-green-500/60 px-2.5 py-1 text-xs text-green-400">
            <Signal size={12} />
            {windowTilde}
            <ChevronDown size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
