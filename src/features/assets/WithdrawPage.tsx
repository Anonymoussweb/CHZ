import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronDown, Eye, EyeOff, ScrollText, Check } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import InfoModal from "@/components/common/InfoModal";
import { totalAmount, calcHandlingFee } from "@/utils/constants";
import AddressModal, { type SavedAddress } from "./components/AddressModal";

const NETWORKS = ["TRC20", "ERC20"];

const NOTICE_PARAGRAPHS = [
  "After submitting the withdrawal application, the funds are in a frozen state because the withdrawal is in progress and the funds are temporarily under the custody of the system, which does not mean that you have lost the asset or the asset is abnormal.",
  "The account will be received within 24 hours after submitting the withdrawal application. If the account is not received after the estimated time of withdrawal, please consult the online customer service.",
  "In order to prevent arbitrage behavior, the transaction volume can be applied for withdrawal after reaching the limit.",
  "The handling fee is 20 USDT within 100 USDT, and 20% will be charged for more than 100 USDT!",
];

const INITIAL_ADDRESSES: SavedAddress[] = [
  { id: "a1", address: "TQn9Y2khEsLJW1ChVWFMSMeRDow5Kcbk1V" },
];

function FieldLabel({ children }: { children: string }) {
  return <p className="mb-2 mt-5 text-sm text-gray-400">{children}</p>;
}

export default function WithdrawPage() {
  const navigate = useNavigate();

  const [network, setNetwork] = useState(NETWORKS[0]);
  const [networkOpen, setNetworkOpen] = useState(false);

  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  const [fundPassword, setFundPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [quantity, setQuantity] = useState("");
  const [showInsufficient, setShowInsufficient] = useState(false);

  const selectedAddress = addresses.find((a) => a.id === selectedId) ?? null;

  const quantityNum = parseFloat(quantity) || 0;
  const handlingFee = calcHandlingFee(quantityNum);

  const handleAddAddress = (address: string) => {
    const newAddr: SavedAddress = { id: `a${Date.now()}`, address };
    setAddresses((prev) => [...prev, newAddr]);
    setSelectedId(newAddr.id);
  };

  const handleSubmit = () => {
    if (totalAmount <= 0) {
      setShowInsufficient(true);
      return;
    }
    navigate("/withdraw/history");
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader
        title="Withdraw"
        transparent
        right={
          <button
            aria-label="Withdrawal records"
            onClick={() => navigate("/withdraw/history")}
            className="text-white"
          >
            <ScrollText size={20} />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        {/* Network dropdown */}
        <FieldLabel>Withdrawal Network</FieldLabel>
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

        {/* Address selector */}
        <FieldLabel>Withdrawal Address</FieldLabel>
        <button
          onClick={() => setAddressModalOpen(true)}
          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white/[0.06] px-4 py-4 text-left"
        >
          {selectedAddress ? (
            <span className="min-w-0 truncate font-semibold text-white">
              {selectedAddress.address}
            </span>
          ) : (
            <span className="font-semibold text-white">Please Choose</span>
          )}
          <ChevronRight size={18} className="shrink-0 text-gray-500" />
        </button>

        {/* Fund password */}
        <FieldLabel>Fund Password</FieldLabel>
        <div className="flex items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-4">
          <input
            type={showPassword ? "text" : "password"}
            value={fundPassword}
            onChange={(e) => setFundPassword(e.target.value)}
            placeholder="please enter the fund password"
            className="w-full bg-transparent text-white placeholder:text-gray-400 focus:outline-none"
          />
          <button
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="ml-2 text-gray-400"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Quantity */}
        <div className="mb-2 mt-5 flex items-center justify-between text-sm">
          <span className="text-gray-400">Quantity</span>
          <span className="font-bold text-white">Available: {totalAmount}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-4">
          <input
            inputMode="decimal"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0"
            className="w-full bg-transparent text-white placeholder:text-gray-400 focus:outline-none"
          />
          <button
            onClick={() => setQuantity(String(totalAmount))}
            className="ml-2 shrink-0 font-bold text-gold"
          >
            Maximum
          </button>
        </div>

        <p className="mt-3 text-sm text-gray-400">
          Handling Fee&nbsp;&nbsp;( {quantityNum > 0 ? `${handlingFee.toFixed(2)} USDT` : "—"} )
        </p>

        {/* Notice */}
        <div className="mt-5 rounded-2xl bg-white/[0.04] p-5">
          <h2 className="text-xl font-bold text-gold">Important Notice</h2>
          <div className="mt-3 space-y-2 text-xs leading-relaxed text-gold/80">
            {NOTICE_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full rounded-full bg-gold py-4 text-base font-bold text-black transition-opacity active:opacity-80"
        >
          withdraw
        </button>
      </div>

      <InfoModal
        open={showInsufficient}
        title="Withdrawal Failed"
        message="Not enough funds to withdraw."
        onClose={() => setShowInsufficient(false)}
      />

      <AddressModal
        open={addressModalOpen}
        addresses={addresses}
        selectedId={selectedId}
        onClose={() => setAddressModalOpen(false)}
        onSelect={setSelectedId}
        onAdd={handleAddAddress}
      />
    </div>
  );
}
