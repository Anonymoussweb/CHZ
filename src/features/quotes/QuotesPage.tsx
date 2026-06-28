import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import QuoteRow from "./components/QuoteRow";
import { QUOTE_CATEGORIES } from "./data";
import useLiveQuotes from "./useLiveQuotes";

/**
 * Quotes tab: searchable market list grouped by category (Digital Currency,
 * Forex, Precious Metals).
 */
export default function QuotesPage() {
  const [activeKey, setActiveKey] = useState(QUOTE_CATEGORIES[0].key);
  const [search, setSearch] = useState("");

  const activeCategory =
    QUOTE_CATEGORIES.find((c) => c.key === activeKey) ?? QUOTE_CATEGORIES[0];

  // Live-ticking prices for the selected category.
  const liveQuotes = useLiveQuotes(activeCategory.quotes);

  const quotes = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return liveQuotes;
    return liveQuotes.filter((q) => q.symbol.toLowerCase().includes(term));
  }, [liveQuotes, search]);

  return (
    <div className="min-h-full bg-gradient-to-b from-[#1d1707] via-ink to-ink">
      {/* Sticky header: title + search + tabs */}
      <div className="sticky top-0 z-10 bg-gradient-to-b from-[#1d1707] to-ink px-4 pt-[calc(env(safe-area-inset-top,0px)+1.25rem)]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-extrabold text-white">Quotes</h1>
          <div className="flex flex-1 items-center gap-2 rounded-full bg-white/5 px-4 py-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="search"
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
            />
            <Search size={18} className="shrink-0 text-gray-400" />
          </div>
        </div>

        <nav className="mt-4 flex gap-7">
          {QUOTE_CATEGORIES.map((category) => {
            const active = category.key === activeKey;
            return (
              <button
                key={category.key}
                onClick={() => setActiveKey(category.key)}
                className="relative pb-3 text-sm font-semibold transition-colors"
              >
                <span className={active ? "text-gold" : "text-gray-400"}>
                  {category.label}
                </span>
                {active && (
                  <span className="absolute -bottom-px left-0 h-0.5 w-full rounded-full bg-gold" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="px-4">
        {/* Column headers */}
        <div className="grid grid-cols-3 items-center py-2 text-xs text-gray-500">
          <span>Name</span>
          <span>Latest Price</span>
          <span className="text-right">24h Change</span>
        </div>

        {quotes.length > 0 ? (
          quotes.map((quote) => <QuoteRow key={quote.symbol} quote={quote} />)
        ) : (
          <p className="py-10 text-center text-sm text-gray-500">No results found.</p>
        )}
      </div>
    </div>
  );
}
