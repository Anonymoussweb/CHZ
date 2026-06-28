import { ChevronRight } from "lucide-react";
import type { Account } from "../data";

interface AccountCardProps {
  account: Account;
}

/**
 * A single wallet/account row with a gold accent bar and available balance.
 */
export default function AccountCard({ account }: AccountCardProps) {
  return (
    <button className="flex w-full flex-col rounded-2xl bg-ink-card p-4 text-left transition-opacity active:opacity-70">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-gold" />
          <span className="text-base font-bold text-white">{account.name}</span>
        </div>
        <ChevronRight size={18} className="text-gray-500" />
      </div>

      <p className="mt-5 text-xs text-gray-400">Available Balance</p>
      <p className="mt-1 font-semibold text-gold">{account.balance}</p>
    </button>
  );
}
