import { useState } from "react";
import { ChevronDown, Check, Copy, Loader2 } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";

const DEPOSIT_ADDRESSES: Record<string, string> = {
  TRC20: "TQn9Y2khEsLJW1ChVWFMSMeRDow5Kcbk1V",
  ERC20: "0x7b3F1a2C9eD4B5a6F8c0E1d2A3b4C5d6E7f89cE1",
};

const NETWORKS = Object.keys(DEPOSIT_ADDRESSES);

export default function RechargePage() {
  const [network, setNetwork] = useState(NETWORKS[0]);
  const [networkOpen, setNetworkOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(false);

  const address = DEPOSIT_ADDRESSES[network];
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=0&data=${encodeURIComponent(
    address
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Recharge" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        {/* Network */}
        <p className="mb-2 text-sm text-gray-400">Deposit Network</p>
        <div className="relative">
          <button
            onClick={() => setNetworkOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-4 text-left"
          >
            <span className="font-bold text-white">{network}</span>
            <ChevronDown
              size={18}
              className={["text-gray-500 transition-transform", networkOpen ? "rotate-180" : ""].join(" ")}
            />
          </button>

          {networkOpen && (
            <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-elevated shadow-xl">
              {NETWORKS.map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    if (n !== network) setQrLoaded(false);
                    setNetwork(n);
                    setNetworkOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-white hover:bg-white/5"
                >
                  {n}
                  {n === network && <Check size={16} className="text-gold" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* QR code */}
        <div className="mt-6 flex flex-col items-center">
          <div className="rounded-2xl bg-white p-4">
            <div className="relative h-[220px] w-[220px]">
              {!qrLoaded && (
                <div className="absolute inset-0 grid place-items-center">
                  <Loader2 size={32} className="animate-spin text-gold" />
                </div>
              )}
              <img
                src={qrSrc}
                alt="Deposit address QR code"
                onLoad={() => setQrLoaded(true)}
                className={[
                  "h-full w-full transition-opacity",
                  qrLoaded ? "opacity-100" : "opacity-0",
                ].join(" ")}
              />
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Scan the QR code or copy the address below
          </p>
        </div>

        {/* Address */}
        <p className="mb-2 mt-6 text-sm text-gray-400">Deposit Address</p>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] px-4 py-4">
          <span className="break-all text-sm text-white">{address}</span>
          <button
            onClick={handleCopy}
            aria-label="Copy address"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-gold"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Notice */}
        <div className="mt-6 rounded-2xl bg-white/[0.04] p-5">
          <h2 className="text-base font-bold text-gold">Important Notice</h2>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-gold/80">
            <li>
              Please send only USDT to this address over the <b>{network}</b> network. Sending
              any other asset or using another network may result in permanent loss.
            </li>
            <li>Minimum deposit: 10 USDT. Deposits below the minimum will not be credited.</li>
            <li>
              Your balance is credited after the required network confirmations, usually within a
              few minutes.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
