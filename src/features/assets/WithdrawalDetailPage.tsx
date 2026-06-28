import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import { getWithdrawalRecord, WITHDRAWAL_STATUS_STYLES } from "./data";

function DetailRow({
  label,
  value,
  className,
  breakAll,
}: {
  label: string;
  value: string;
  className?: string;
  breakAll?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/5 py-3.5">
      <dt className="shrink-0 text-sm text-gray-400">{label}</dt>
      <dd className={["text-right text-sm text-white", breakAll ? "break-all" : "", className].join(" ")}>
        {value}
      </dd>
    </div>
  );
}

export default function WithdrawalDetailPage() {
  const { id = "" } = useParams();
  const record = getWithdrawalRecord(id);
  const [loading, setLoading] = useState(true);

  // Simulate fetching the record details from an API.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Withdrawal Details" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <Loader2 size={32} className="animate-spin text-gold" />
            <p className="mt-3 text-sm">Loading...</p>
          </div>
        ) : !record ? (
          <p className="py-24 text-center text-sm text-gray-500">Record not found.</p>
        ) : (
          <>
            <div className="flex flex-col items-center py-6">
              <p className="text-3xl font-extrabold text-white">
                {record.amount} <span className="text-base font-medium text-gray-400">USDT</span>
              </p>
              <p
                className={["mt-2 text-sm font-semibold", WITHDRAWAL_STATUS_STYLES[record.status]].join(" ")}
              >
                {record.status}
              </p>
            </div>

            <dl className="rounded-2xl bg-white/[0.04] px-4">
              <DetailRow label="Status" value={record.status} className={WITHDRAWAL_STATUS_STYLES[record.status]} />
              <DetailRow label="Total Withdrawal Amount" value={`${record.amount} USDT`} />
              <DetailRow label="Handling Amount (40%)" value={`${record.handlingFee} USDT`} />
              <DetailRow label="Amount Received" value={`${record.actualAmount} USDT`} className="text-gold" />
              <DetailRow label="Withdrawal Network" value={record.network} />
              <DetailRow label="Withdrawal Address" value={record.address} breakAll />
              <DetailRow label="Withdrawal Time" value={record.time} />
            </dl>
          </>
        )}
      </div>
    </div>
  );
}
