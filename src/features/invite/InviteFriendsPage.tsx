import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, Check, Info, Gem } from "lucide-react";
import { useToast } from "@/components/common/Toast";
import { USER_PROFILE } from "@/features/personal-center/data";
import heroBanner from "@/assets/images/hero-globe.png";

const INVITE_CODE = USER_PROFILE.id.charAt(0) + USER_PROFILE.id.slice(1).toLowerCase();
const SHARE_LINK = `https://chzbitr.com/#/register?code=${INVITE_CODE}`;

export default function InviteFriendsPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [copied, setCopied] = useState<"code" | "link" | null>(null);

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=0&data=${encodeURIComponent(
    SHARE_LINK
  )}`;

  const copy = async (value: string, which: "code" | "link") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(which);
      showToast("Copied");
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex h-full flex-col bg-ink">
      {/* Banner */}
      <div className="relative shrink-0">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="absolute left-4 top-4 z-10 text-white active:opacity-60"
        >
          <ArrowLeft size={22} />
        </button>
        <img src={heroBanner} alt="Invite friends" className="h-52 w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-10">
        {/* QR + invite code + share link */}
        <div className="flex gap-3">
          <div className="shrink-0 rounded-xl bg-white p-2">
            <img src={qrSrc} alt="Invite QR" className="h-[104px] w-[104px]" />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2">
            <div className="flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-3">
              <span className="text-xs text-gray-400">Invitation Code</span>
              <button
                onClick={() => copy(INVITE_CODE, "code")}
                className="flex items-center gap-1.5 text-sm font-semibold text-white"
              >
                {INVITE_CODE}
                {copied === "code" ? (
                  <Check size={14} className="text-gold" />
                ) : (
                  <Copy size={14} className="text-gold" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-3">
              <span className="text-xs text-gray-400">Share Link</span>
              <button
                onClick={() => copy(SHARE_LINK, "link")}
                className="flex min-w-0 items-center gap-1.5 text-sm font-semibold text-white"
              >
                <span className="max-w-[90px] truncate">{SHARE_LINK}</span>
                {copied === "link" ? (
                  <Check size={14} className="shrink-0 text-gold" />
                ) : (
                  <Copy size={14} className="shrink-0 text-gold" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* My Earnings header */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-lg font-bold text-white">My Earnings</h2>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            Level Description <Info size={12} />
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            Rule Description <Info size={12} />
          </span>
        </div>

        {/* Profile card */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#2c2509] to-[#1c1708] px-4 py-5">
          <img
            src={USER_PROFILE.avatar}
            alt="Avatar"
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-gray-400">ID:{USER_PROFILE.id}</p>
            <p className="truncate text-base font-bold capitalize text-white">
              {USER_PROFILE.email}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-bold text-gold">
            <Gem size={12} />
            VIP{USER_PROFILE.vipLevel}
          </span>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 rounded-2xl bg-gradient-to-r from-[#2c2509] to-[#1c1708] py-6">
          <div className="text-center">
            <p className="text-2xl font-extrabold text-white">2</p>
            <p className="mt-1 text-xs text-gray-400">Team Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-extrabold text-white">0</p>
            <p className="mt-1 text-xs text-gray-400">Invitation Income</p>
          </div>
        </div>
      </div>
    </div>
  );
}
