import AssetSummaryCard from "./components/AssetSummaryCard";
import AccountCard from "./components/AccountCard";
import { ASSET_SUMMARY, ACCOUNTS } from "./data";

/**
 * My Assets tab: portfolio valuation, wallet quick-actions and account list.
 */
export default function AssetsPage() {
  return (
    <div className="min-h-full bg-gradient-to-b from-[#1d1707] via-ink to-ink">
      <header className="px-5 pb-2 pt-[calc(env(safe-area-inset-top,0px)+1.25rem)]">
        <h1 className="text-2xl font-extrabold">
          <span className="text-white">My </span>
          <span className="text-gold">Assets</span>
        </h1>
      </header>

      <div className="px-4 pb-6 pt-4">
        <AssetSummaryCard summary={ASSET_SUMMARY} />

        <h2 className="mb-3 mt-7 text-xl font-bold text-white">My Account</h2>

        <div className="space-y-4">
          {ACCOUNTS.map((account) => (
            <AccountCard key={account.key} account={account} />
          ))}
        </div>
      </div>
    </div>
  );
}
