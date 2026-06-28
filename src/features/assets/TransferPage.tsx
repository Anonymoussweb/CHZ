import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Gem,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
} from "lucide-react";
import { totalAmount } from "@/utils/constants";

type Wallet = "Exchange" | "Trade";

const WALLET_BALANCES: Record<Wallet, number> = {
  Exchange: totalAmount,
  Trade: 0,
};

export default function TransferPage() {
  const navigate = useNavigate();

  const [from, setFrom] = useState<Wallet>("Exchange");
  const [to, setTo] = useState<Wallet>("Trade");
  const [quantity, setQuantity] = useState("");

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const available = WALLET_BALANCES[from];

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      {/* Header */}
      <header className="grid grid-cols-[auto_1fr_auto] items-center px-4 py-4">
        <button onClick={() => navigate(-1)} aria-label="Go back" className="text-white">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-center text-lg font-bold text-white">Fund Transfer</h1>
        <span className="w-[22px]" />
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-2">
        {/* Currency */}
        <p className="mb-2 mt-3 text-sm text-gray-400">Select Currency</p>
        <button className="flex w-full items-center gap-2 rounded-2xl border border-gold/60 px-4 py-4 text-left">
          <Gem size={20} className="text-cyan-400" />
          <span className="font-bold text-white">USDT</span>
        </button>

        {/* Wallet from / to */}
        <p className="mb-2 mt-5 text-sm text-gray-400">Wallet</p>
        <div className="relative rounded-2xl bg-white/[0.04] p-4">
          {/* connecting line */}
          <span className="absolute left-[31px] top-12 bottom-12 w-px bg-gold/40" />

          <button className="flex w-full items-center gap-3 py-2 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-gray-300">
              <ChevronDown size={16} />
            </span>
            <span className="flex-1">
              <span className="block font-bold text-white">{from}</span>
              <span className="block text-xs text-gray-400">
                Available : {available} USDT
              </span>
            </span>
            <ChevronRight size={18} className="text-gray-500" />
          </button>

          <div className="flex justify-center py-2">
            <button
              onClick={swap}
              aria-label="Swap wallets"
              className="grid h-11 w-11 place-items-center rounded-full bg-gold text-black shadow-glow transition-transform active:scale-95"
            >
              <ArrowUpDown size={20} />
            </button>
          </div>

          <button className="flex w-full items-center gap-3 py-2 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/90 text-black">
              <ChevronUp size={16} />
            </span>
            <span className="flex-1 font-bold text-white">{to}</span>
            <ChevronRight size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Quantity */}
        <p className="mb-2 mt-5 text-sm text-gray-400">Quantity</p>
        <div className="flex items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-4">
          <input
            inputMode="decimal"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="please enter quantity"
            className="w-full bg-transparent text-white placeholder:text-gray-400 focus:outline-none"
          />
          <span className="ml-2 text-sm font-medium text-gray-400">USDT</span>
          <button
            onClick={() => setQuantity(String(available))}
            className="ml-3 shrink-0 font-bold text-gold"
          >
            Maximum
          </button>
        </div>

        {/* Action */}
        <button className="mt-6 w-full rounded-full bg-gold py-4 text-base font-bold text-black transition-opacity active:opacity-80">
          exchange
        </button>
      </div>
    </div>
  );
}
