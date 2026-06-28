import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PERCENT_PRESETS } from "../data";
import useDeliveryWindow from "../useDeliveryWindow";

/**
 * Order entry: duration/window selectors, amount input, balance presets and
 * the CALL / PUT action buttons.
 */
export default function OrderForm() {
  const [amount, setAmount] = useState("");
  const { windowDash } = useDeliveryWindow();

  return (
    <div className="px-4 pt-4">
      {/* Duration + delivery window selectors */}
      <div className="flex gap-3">
        <button className="flex flex-1 items-center justify-between rounded-full bg-white/5 px-4 py-2.5 text-sm text-white">
          60s
          <ChevronDown size={16} className="text-gray-400" />
        </button>
        <button className="flex flex-1 items-center justify-between rounded-full bg-white/5 px-4 py-2.5 text-sm tabular-nums text-white">
          {windowDash}
          <ChevronDown size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Amount input */}
      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          inputMode="decimal"
          placeholder="0"
          className="w-full bg-transparent text-base text-white placeholder:text-gray-500 focus:outline-none"
        />
        <span className="ml-2 text-sm font-medium text-gray-400">USDT</span>
      </div>

      {/* Available balance */}
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-white">
          Available <span className="font-semibold">0.00</span>
        </span>
        <span className="text-gray-400">USDT</span>
      </div>

      {/* Percentage presets */}
      <div className="mt-3 grid grid-cols-4 gap-2">
        {PERCENT_PRESETS.map((pct) => (
          <button
            key={pct}
            onClick={() => setAmount(String(pct))}
            className="rounded-full border border-gold/60 py-1.5 text-xs font-medium text-gold transition-colors active:bg-gold/10"
          >
            {pct}%
          </button>
        ))}
      </div>

      {/* Call / Put */}
      <div className="mt-4 space-y-3">
        <button className="w-full rounded-full bg-green-500 py-3.5 text-base font-bold text-white transition-opacity active:opacity-80">
          CALL 50.47%
        </button>
        <button className="w-full rounded-full bg-rose-500 py-3.5 text-base font-bold text-white transition-opacity active:opacity-80">
          PUT 54.53%
        </button>
      </div>
    </div>
  );
}
