import { useState } from "react";
import { Inbox } from "lucide-react";
import { ORDER_TABS } from "../data";
import HistoricalOrders from "./HistoricalOrders";

function InvitedMePanel() {
  const [code, setCode] = useState("");

  return (
    <div className="pt-4">
      <div className="flex items-center justify-between rounded-full border border-gold/50 py-1.5 pl-4 pr-1.5">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter the order code"
          className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 focus:outline-none"
        />
        <button className="shrink-0 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-black transition-opacity active:opacity-80">
          recognize
        </button>
      </div>
    </div>
  );
}

/**
 * Order history tabs with an empty-state placeholder.
 */
export default function OrderTabs() {
  const [active, setActive] = useState(ORDER_TABS[0]);

  return (
    <div className="mt-6 px-4">
      <nav className="no-scrollbar flex gap-6 overflow-x-auto border-b border-white/5">
        {ORDER_TABS.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className="relative shrink-0 whitespace-nowrap pb-3 text-xs font-medium"
            >
              <span className={isActive ? "text-gold" : "text-gray-400"}>{tab}</span>
              {isActive && (
                <span className="absolute -bottom-px left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-gold" />
              )}
            </button>
          );
        })}
      </nav>

      {active === "Historical Orders" ? (
        <HistoricalOrders />
      ) : (
        <>
          {active === "Invited Me" && <InvitedMePanel />}

          <div className="flex flex-col items-center justify-center py-14 text-gray-500">
            <Inbox size={56} strokeWidth={1} className="text-gray-600" />
            <p className="mt-4 text-sm">No Data</p>
          </div>
        </>
      )}
    </div>
  );
}
