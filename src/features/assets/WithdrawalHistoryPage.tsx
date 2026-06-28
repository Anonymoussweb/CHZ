import { useEffect, useState } from "react";
import { Inbox, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SubPageHeader from "@/components/layout/SubPageHeader";
import { WITHDRAWAL_RECORDS, WITHDRAWAL_STATUS_STYLES } from "./data";

export default function WithdrawalHistoryPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Simulate fetching the records from an API.
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Withdrawal History" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <Loader2 size={32} className="animate-spin text-gold" />
            <p className="mt-3 text-sm">Loading...</p>
          </div>
        ) : WITHDRAWAL_RECORDS.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-500">
            <Inbox size={56} strokeWidth={1} className="text-gray-600" />
            <p className="mt-4 text-sm">No Data</p>
          </div>
        ) : (
          <div className="space-y-4">
            {WITHDRAWAL_RECORDS.map((rec) => (
              <button
                key={rec.id}
                onClick={() => navigate(`/withdraw/history/${rec.id}`)}
                className="w-full rounded-2xl bg-white/[0.04] p-4 text-left transition-opacity active:opacity-70"
              >
                <div className="flex items-center justify-end border-b border-white/10 pb-2.5">
                  <span
                    className={["text-xs font-semibold", WITHDRAWAL_STATUS_STYLES[rec.status]].join(" ")}
                  >
                    {rec.status}
                  </span>
                </div>

                <dl className="mt-2.5 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Total Withdrawal Amount</dt>
                    <dd className="font-semibold text-white">{rec.amount} USDT</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Handling Amount (40%)</dt>
                    <dd className="text-white">{rec.handlingFee} USDT</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Amount Received</dt>
                    <dd className="font-semibold text-gold">{rec.actualAmount} USDT</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Withdrawal Network</dt>
                    <dd className="text-white">{rec.network}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-gray-400">Withdrawal Address</dt>
                    <dd className="truncate text-white">{rec.address}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Withdrawal Time</dt>
                    <dd className="text-white">{rec.time}</dd>
                  </div>
                </dl>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
