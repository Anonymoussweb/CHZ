import { useMemo, useState } from "react";
import { ChevronRight, ArrowUpDown, Check, X } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import InfoModal from "@/components/common/InfoModal";
import { totalAmount } from "@/utils/constants";

interface Coin {
  symbol: string;
  /** Reference price in USDT, used to derive cross rates. */
  priceUsd: number;
  /** Balance available to spend from this coin's wallet. */
  balance: number;
  /** Tailwind classes for the coin badge. */
  badge: string;
  /** Glyph rendered inside the badge. */
  glyph: string;
}

const COINS: Coin[] = [
  { symbol: "USDT", priceUsd: 1, balance: totalAmount, badge: "bg-teal-500", glyph: "₮" },
  { symbol: "BTC", priceUsd: 60192.4, balance: 0, badge: "bg-orange-500", glyph: "₿" },
  { symbol: "ETH", priceUsd: 2980, balance: 0, badge: "bg-indigo-500", glyph: "Ξ" },
  { symbol: "BNB", priceUsd: 590, balance: 0, badge: "bg-yellow-500", glyph: "B" },
  { symbol: "SOL", priceUsd: 145, balance: 0, badge: "bg-purple-500", glyph: "S" },
  { symbol: "XRP", priceUsd: 0.52, balance: 0, badge: "bg-sky-500", glyph: "X" },
  { symbol: "TRX", priceUsd: 0.12, balance: 0, badge: "bg-red-500", glyph: "T" },
];

const COIN_BY_SYMBOL = Object.fromEntries(COINS.map((c) => [c.symbol, c]));

/** Formats an amount with the precision typical for the coin. */
function formatAmount(value: number, symbol: string): string {
  const decimals = symbol === "USDT" ? 2 : 8;
  if (!Number.isFinite(value)) return (0).toFixed(decimals);
  return value.toFixed(decimals);
}

export default function ExchangePage() {
  const [fromKey, setFromKey] = useState("USDT");
  const [toKey, setToKey] = useState("BTC");
  const [amount, setAmount] = useState("0");
  const [selecting, setSelecting] = useState<"from" | "to" | null>(null);
  const [modal, setModal] = useState<{ message: string; variant: "error" | "success" } | null>(
    null
  );

  const from = COIN_BY_SYMBOL[fromKey];
  const to = COIN_BY_SYMBOL[toKey];

  /** How much `to` you receive per 1 `from`. */
  const rate = from.priceUsd / to.priceUsd;

  const consumeValue = parseFloat(amount) || 0;
  const receiveAmount = useMemo(() => consumeValue * rate, [consumeValue, rate]);

  const swap = () => {
    setFromKey(toKey);
    setToKey(fromKey);
    setAmount("0");
  };

  const handleSelect = (symbol: string) => {
    if (selecting === "from") {
      if (symbol === toKey) setToKey(fromKey);
      setFromKey(symbol);
    } else if (selecting === "to") {
      if (symbol === fromKey) setFromKey(toKey);
      setToKey(symbol);
    }
    setSelecting(null);
  };

  const handleConfirm = () => {
    if (consumeValue <= 0) {
      setModal({ message: "Please enter an amount to exchange.", variant: "error" });
      return;
    }
    if (consumeValue > from.balance) {
      setModal({
        message: `Insufficient ${from.symbol} balance to complete this exchange.`,
        variant: "error",
      });
      return;
    }
    setModal({
      message: `Successfully exchanged ${formatAmount(consumeValue, from.symbol)} ${
        from.symbol
      } for ${formatAmount(receiveAmount, to.symbol)} ${to.symbol}.`,
      variant: "success",
    });
  };

  return (
    <div className="flex h-full flex-col bg-ink">
      <SubPageHeader title="Exchange" />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-2">
        {/* Consume */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Consume</span>
          <span className="text-gray-400">
            Available : {formatAmount(from.balance, from.symbol)} {from.symbol}
          </span>
        </div>

        <div className="relative">
          <CoinCard
            coin={from}
            onSelect={() => setSelecting("from")}
            input={
              <div className="flex items-center gap-2">
                <input
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="0"
                  className="w-full bg-transparent text-xl font-bold text-white outline-none placeholder:text-gray-600"
                />
                <span className="text-sm font-semibold text-white">{from.symbol}</span>
                <button
                  onClick={() => setAmount(String(from.balance))}
                  className="text-sm font-bold text-gold active:opacity-70"
                >
                  All
                </button>
              </div>
            }
          />

          {/* Swap button + connector line */}
          <div className="relative my-3 flex justify-center">
            <span className="absolute left-1/2 top-1/2 h-[120%] w-px -translate-x-1/2 -translate-y-1/2 bg-white/10" />
            <button
              onClick={swap}
              aria-label="Swap currencies"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-gold text-black shadow-lg transition-transform active:scale-90"
            >
              <ArrowUpDown size={18} />
            </button>
          </div>

          {/* Get */}
          <p className="mb-2 text-sm text-gray-400">Get</p>
          <CoinCard
            coin={to}
            onSelect={() => setSelecting("to")}
            input={
              <span className="block text-xl font-bold text-white">
                {formatAmount(receiveAmount, to.symbol)}
              </span>
            }
          />
        </div>

        {/* Rate */}
        <p className="mt-6 text-center text-sm text-gray-300">
          1 {from.symbol} ≈ {formatAmount(rate, to.symbol)} {to.symbol}
        </p>

        {/* Confirm */}
        <button
          onClick={handleConfirm}
          className="mt-4 w-full rounded-2xl bg-gradient-to-br from-gold-light to-gold py-4 text-base font-bold text-black transition-opacity active:opacity-80"
        >
          Confirm
        </button>
      </div>

      {/* Coin selector */}
      {selecting && (
        <CoinSelector
          activeSymbol={selecting === "from" ? fromKey : toKey}
          onSelect={handleSelect}
          onClose={() => setSelecting(null)}
        />
      )}

      <InfoModal
        open={modal !== null}
        title={modal?.variant === "success" ? "Exchange Successful" : "Notice"}
        message={modal?.message ?? ""}
        variant={modal?.variant ?? "error"}
        onClose={() => setModal(null)}
      />
    </div>
  );
}

interface CoinBadgeProps {
  coin: Coin;
  sizeClass?: string;
}

function CoinBadge({ coin, sizeClass = "h-7 w-7" }: CoinBadgeProps) {
  return (
    <span
      className={[
        "grid place-items-center rounded-full text-sm font-bold text-white",
        sizeClass,
        coin.badge,
      ].join(" ")}
    >
      {coin.glyph}
    </span>
  );
}

interface CoinCardProps {
  coin: Coin;
  input: React.ReactNode;
  onSelect: () => void;
}

/** Olive/gold card with a tappable coin selector row on top and an amount row below. */
function CoinCard({ coin, input, onSelect }: CoinCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gold/25">
      <button
        onClick={onSelect}
        className="flex w-full items-center justify-between bg-[#2c2509] px-4 py-4 text-left active:opacity-80"
      >
        <span className="flex items-center gap-2.5">
          <CoinBadge coin={coin} />
          <span className="text-base font-bold text-white">{coin.symbol}</span>
        </span>
        <ChevronRight size={18} className="text-gray-400" />
      </button>

      <div className="bg-[#1b1707] px-4 py-4">{input}</div>
    </div>
  );
}

interface CoinSelectorProps {
  activeSymbol: string;
  onSelect: (symbol: string) => void;
  onClose: () => void;
}

/** Bottom sheet listing the available cryptos to exchange. */
function CoinSelector({ activeSymbol, onSelect, onClose }: CoinSelectorProps) {
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button aria-label="Close" className="absolute inset-0 bg-black/60" onClick={onClose} />

      <div className="relative z-10 max-h-[75%] overflow-y-auto rounded-t-2xl bg-ink-elevated pb-6">
        <div className="sticky top-0 flex items-center justify-between bg-ink-elevated px-4 py-4">
          <h2 className="text-base font-bold text-white">Select Currency</h2>
          <button onClick={onClose} aria-label="Close" className="text-gray-400 active:opacity-60">
            <X size={20} />
          </button>
        </div>

        {COINS.map((coin) => (
          <button
            key={coin.symbol}
            onClick={() => onSelect(coin.symbol)}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left active:bg-white/5"
          >
            <span className="flex items-center gap-3">
              <CoinBadge coin={coin} sizeClass="h-8 w-8" />
              <span className="font-bold text-white">{coin.symbol}</span>
            </span>
            {coin.symbol === activeSymbol && <Check size={18} className="text-gold" />}
          </button>
        ))}
      </div>
    </div>
  );
}
