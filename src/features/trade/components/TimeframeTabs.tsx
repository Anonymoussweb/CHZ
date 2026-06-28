import { useState } from "react";
import { TIMEFRAMES } from "../data";

/**
 * Horizontally scrollable chart timeframe selector.
 */
export default function TimeframeTabs() {
  const [active, setActive] = useState("1 Min");

  return (
    <div className="no-scrollbar mt-3 flex gap-4 overflow-x-auto px-4 pb-2">
      {TIMEFRAMES.map((tf) => (
        <button
          key={tf}
          onClick={() => setActive(tf)}
          className={[
            "whitespace-nowrap text-sm font-medium transition-colors",
            active === tf ? "text-gold" : "text-gray-400",
          ].join(" ")}
        >
          {tf}
        </button>
      ))}
    </div>
  );
}
