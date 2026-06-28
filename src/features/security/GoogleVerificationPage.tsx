import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Copy, Loader2, ShieldCheck } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import { useToast } from "@/components/common/Toast";
import { USER_PROFILE } from "@/features/personal-center/data";

const SECRET = "JBSWY3DPEHPK3PXP";

export default function GoogleVerificationPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const otpauth = `otpauth://totp/CHZBIT:${USER_PROFILE.email}?secret=${SECRET}&issuer=CHZBIT`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=0&data=${encodeURIComponent(
    otpauth
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SECRET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const handleConfirm = () => {
    if (submitting) return;
    if (!/^\d{6}$/.test(code.trim())) {
      showToast("Enter the 6-digit code");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      showToast("Google Authenticator updated");
      navigate(-1);
    }, 1000);
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Google Verification" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        {/* Bound status */}
        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-4 py-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-green-500/15 text-green-400">
            <ShieldCheck size={20} />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">Authenticator Bound</p>
            <p className="text-xs text-gray-400">Your account is protected by Google Authenticator.</p>
          </div>
          <span className="rounded-full bg-green-500/15 px-2.5 py-1 text-xs font-semibold text-green-400">
            Added
          </span>
        </div>

        <p className="mt-6 text-sm font-semibold text-white">Replace binding</p>
        <p className="mt-1 text-xs text-gray-400">
          Scan the QR code (or add the key) in Google Authenticator, then enter the new 6-digit code
          to update your binding.
        </p>

        {/* QR */}
        <div className="mt-4 flex flex-col items-center">
          <div className="rounded-2xl bg-white p-3">
            <div className="relative h-[200px] w-[200px]">
              {!qrLoaded && (
                <div className="absolute inset-0 grid place-items-center">
                  <Loader2 size={28} className="animate-spin text-gold" />
                </div>
              )}
              <img
                src={qrSrc}
                alt="Authenticator QR"
                onLoad={() => setQrLoaded(true)}
                className={["h-full w-full transition-opacity", qrLoaded ? "opacity-100" : "opacity-0"].join(" ")}
              />
            </div>
          </div>
        </div>

        {/* Secret key */}
        <p className="mb-2 mt-6 text-xs text-gold/70">Setup Key</p>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] px-4 py-3.5">
          <span className="break-all text-sm tracking-wider text-white">{SECRET}</span>
          <button
            onClick={handleCopy}
            aria-label="Copy key"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-gold"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Code */}
        <p className="mb-2 mt-6 text-xs text-gold/70">Verification Code</p>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          inputMode="numeric"
          placeholder="Enter 6-digit code"
          className="w-full rounded-full bg-[#2a2206] px-5 py-3.5 text-sm tracking-widest text-white outline-none placeholder:text-gray-500 placeholder:tracking-normal focus:ring-1 focus:ring-gold/50"
        />

        <button
          onClick={handleConfirm}
          disabled={submitting}
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-bold text-black transition-opacity active:opacity-80 disabled:opacity-70"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "Updating..." : "Confirm"}
        </button>
      </div>
    </div>
  );
}
