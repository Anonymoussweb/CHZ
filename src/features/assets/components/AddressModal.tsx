import { useState } from "react";
import { X, Check, Plus } from "lucide-react";

export interface SavedAddress {
  id: string;
  address: string;
}

interface AddressModalProps {
  open: boolean;
  addresses: SavedAddress[];
  selectedId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
  onAdd: (address: string) => void;
}

/**
 * Bottom-sheet for picking a saved withdrawal address or adding a new one.
 * Scoped to the phone column (absolute within the mobile shell).
 */
export default function AddressModal({
  open,
  addresses,
  selectedId,
  onClose,
  onSelect,
  onAdd,
}: AddressModalProps) {
  const [adding, setAdding] = useState(false);
  const [address, setAddress] = useState("");

  if (!open) return null;

  const resetAndClose = () => {
    setAdding(false);
    setAddress("");
    onClose();
  };

  const handleSave = () => {
    if (!address.trim()) return;
    onAdd(address.trim());
    setAdding(false);
    setAddress("");
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button
        aria-label="Close"
        className="absolute inset-0 bg-black/60"
        onClick={resetAndClose}
      />

      <div className="relative z-10 max-h-[82%] overflow-y-auto rounded-t-3xl bg-ink-elevated p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {adding ? "Add New Address" : "Withdrawal Address"}
          </h2>
          <button onClick={resetAndClose} aria-label="Close" className="text-gray-400">
            <X size={20} />
          </button>
        </div>

        {adding ? (
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm text-gray-400">Address</p>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter wallet address"
                className="w-full rounded-2xl bg-white/[0.06] px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setAdding(false)}
                className="flex-1 rounded-full border border-white/20 py-3 font-semibold text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 rounded-full bg-gold py-3 font-bold text-black transition-opacity active:opacity-80"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {addresses.map((addr) => {
              const isSelected = addr.id === selectedId;
              return (
                <button
                  key={addr.id}
                  onClick={() => {
                    onSelect(addr.id);
                    resetAndClose();
                  }}
                  className={[
                    "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left",
                    isSelected ? "border-gold bg-gold/10" : "border-white/10 bg-white/[0.04]",
                  ].join(" ")}
                >
                  <span className="truncate text-sm text-white">{addr.address}</span>
                  {isSelected && <Check size={18} className="shrink-0 text-gold" />}
                </button>
              );
            })}

            <button
              onClick={() => setAdding(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-gold/60 py-3.5 font-semibold text-gold"
            >
              <Plus size={18} />
              Add New Address
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
