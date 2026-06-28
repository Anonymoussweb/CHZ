import { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { UserProfile } from "../data";

interface ProfileCardProps {
  user: UserProfile;
}

/**
 * Gold-bordered identity card: avatar, email, copyable ID, certification
 * status and VIP badge.
 */
export default function ProfileCard({ user }: ProfileCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(user.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not available — ignore */
    }
  };

  return (
    <div className="relative mt-12 rounded-3xl border-2 border-gold bg-black/40 px-5 pb-5 pt-12">
      {/* Avatar straddles the card's top border */}
      <img
        src={user.avatar}
        alt="Profile avatar"
        className="absolute -top-9 left-5 h-[72px] w-[72px] rounded-full bg-ink object-cover ring-2 ring-gold"
      />

      {/* VIP badge */}
      <div className="absolute right-4 top-5 flex items-center gap-1 rounded-full bg-black px-2.5 py-1 text-xs font-bold text-gold ring-1 ring-gold/60">
        <span className="grid h-4 w-4 place-items-center rounded-sm bg-gold text-[10px] text-black">
          V
        </span>
        VIP{user.vipLevel}
      </div>

      <p className="truncate text-lg font-bold text-white">{user.email}</p>

      <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-300">
        <span>ID:{user.id}</span>
        <button
          onClick={handleCopy}
          aria-label="Copy ID"
          className="text-gray-400 transition-opacity active:opacity-60"
        >
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
        </button>
      </div>

      <span
        className={[
          "mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold",
          user.certified
            ? "bg-gold text-black"
            : "border border-white/30 text-gray-300",
        ].join(" ")}
      >
        {user.certified ? user.certificationLabel : "not certified"}
      </span>
    </div>
  );
}
