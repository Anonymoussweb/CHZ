import { AlertTriangle, CheckCircle2 } from "lucide-react";

interface InfoModalProps {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  variant?: "error" | "success";
  onClose: () => void;
}

/**
 * Centered informational/error dialog, scoped to the phone column.
 */
export default function InfoModal({
  open,
  title = "Notice",
  message,
  confirmLabel = "OK",
  variant = "error",
  onClose,
}: InfoModalProps) {
  if (!open) return null;

  const isSuccess = variant === "success";

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-8">
      <button aria-label="Close" className="absolute inset-0 bg-black/60" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xs rounded-2xl bg-ink-elevated p-6 text-center">
        <div
          className={[
            "mx-auto grid h-12 w-12 place-items-center rounded-full",
            isSuccess ? "bg-green-500/15 text-green-500" : "bg-rose-500/15 text-rose-500",
          ].join(" ")}
        >
          {isSuccess ? <CheckCircle2 size={26} /> : <AlertTriangle size={26} />}
        </div>
        <h2 className="mt-4 text-base font-bold text-white">{title}</h2>
        <p className="mt-2 text-sm text-gray-400">{message}</p>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-full bg-gold py-3 font-bold text-black transition-opacity active:opacity-80"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
