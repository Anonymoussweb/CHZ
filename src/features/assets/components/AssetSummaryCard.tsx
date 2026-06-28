import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowUpFromLine,
  Wallet,
  ArrowRightLeft,
  RefreshCw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AssetSummary } from "../data";

interface AssetSummaryCardProps {
  summary: AssetSummary;
}

interface QuickAction {
  key: string;
  label: string;
  icon: LucideIcon;
  to?: string;
}

const ACTIONS: QuickAction[] = [
  { key: "withdraw", label: "Withdraw", icon: ArrowUpFromLine, to: "/withdraw" },
  { key: "recharge", label: "Recharge", icon: Wallet, to: "/recharge" },
  { key: "transfer", label: "Transfer", icon: ArrowRightLeft, to: "/transfer" },
  { key: "exchange", label: "Exchange", icon: RefreshCw, to: "/exchange" },
];

/**
 * Gold valuation panel + the four wallet quick-actions, wrapped in one card.
 */
export default function AssetSummaryCard({ summary }: AssetSummaryCardProps) {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);

  /** Masks a value with asterisks while balances are hidden. */
  const mask = (value: string) => (hidden ? "****" : value);

  return (
    <div className="rounded-2xl bg-ink-card">
      {/* Gold valuation panel (full width — no side margin, fully rounded) */}
      <div className="rounded-2xl bg-gradient-to-br from-gold-light to-gold p-4 text-black">
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="flex items-center gap-1.5">
            Asset Valuation
            <button
              type="button"
              onClick={() => setHidden((prev) => !prev)}
              aria-label={hidden ? "Show balances" : "Hide balances"}
              aria-pressed={hidden}
              className="transition-opacity active:opacity-60"
            >
              {hidden ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </span>
          <span>{summary.currency}</span>
        </div>

        <p className="mt-2 text-3xl font-extrabold tracking-tight">{mask(summary.valuation)}</p>

        <div className="mt-2 flex items-center justify-between text-sm">
          <span>≈${mask(summary.approxUsd)}</span>
          <span>Today&apos;s Earnings: {mask(summary.todayEarnings)}</span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-1 px-3 py-5">
        {ACTIONS.map(({ key, label, icon: Icon, to }) => (
          <button
            key={key}
            onClick={() => to && navigate(to)}
            className="flex flex-col items-center gap-1.5 transition-opacity active:opacity-60"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-black">
              <Icon size={20} />
            </span>
            <span className="text-xs text-white">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
