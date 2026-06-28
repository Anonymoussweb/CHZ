import { Trophy } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";

interface Certification {
  key: string;
  title: string;
  status: string;
  /** Tailwind gradient classes for the hexagon badge. */
  badge: string;
  iconClass: string;
}

const CERTS: Certification[] = [
  {
    key: "junior",
    title: "Junior Certification",
    status: "verified",
    badge: "bg-gradient-to-br from-gray-100 to-gray-400",
    iconClass: "text-gray-500",
  },
  {
    key: "advanced",
    title: "Advanced Certification",
    status: "verified",
    badge: "bg-gradient-to-br from-gold-light to-gold-dark",
    iconClass: "text-amber-800",
  },
];

const HEXAGON = "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]";

/** Read-only view of the account's certification levels. */
export default function AuthenticatePage() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Authenticate" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-16">
        {CERTS.map((cert) => (
          <div
            key={cert.key}
            className="relative mb-12 rounded-2xl border border-gold/50 bg-ink-card px-5 pb-6 pt-14"
          >
            {/* Hexagon trophy badge overlapping the card's top edge */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2">
              <div className={["grid h-20 w-20 place-items-center", HEXAGON, cert.badge].join(" ")}>
                <Trophy size={34} className={cert.iconClass} />
              </div>
            </div>

            <p className="text-center text-lg font-semibold text-white">{cert.title}</p>

            <div className="mt-4 rounded-full bg-[#2a2206] py-3 text-center text-sm font-semibold text-orange-400">
              {cert.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
