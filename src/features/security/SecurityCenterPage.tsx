import { useNavigate } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import SubPageHeader from "@/components/layout/SubPageHeader";

interface SecurityItem {
  key: string;
  label: string;
  to: string;
  icon: ReactNode;
  status?: string;
}

const ITEMS: SecurityItem[] = [
  {
    key: "google",
    label: "Google Verification",
    to: "/security-center/google",
    icon: <span className="text-lg font-extrabold text-black">G</span>,
    status: "Added",
  },
  {
    key: "change-password",
    label: "Change Password",
    to: "/security-center/change-password",
    icon: <ShieldCheck size={22} className="text-black" />,
  },
  {
    key: "fund-password",
    label: "Fund Password",
    to: "/security-center/fund-password",
    icon: <ShieldCheck size={22} className="text-black" />,
  },
];

export default function SecurityCenterPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Security Center" transparent />

      <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-10 pt-3">
        {ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => navigate(item.to)}
            className="flex w-full items-center gap-4 rounded-2xl bg-gradient-to-r from-[#2c2509] to-[#1c1708] px-4 py-5 text-left transition-opacity active:opacity-80"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold">
              {item.icon}
            </span>
            <span className="flex-1 text-base font-bold text-white">{item.label}</span>
            {item.status && (
              <span className="rounded-full bg-green-500/15 px-2.5 py-1 text-xs font-semibold text-green-400">
                {item.status}
              </span>
            )}
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
