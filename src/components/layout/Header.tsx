import { Headphones, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import brandLogo from "@/assets/images/brand-logo.png";

/**
 * Top app bar: brand mark on the left, quick-action icons on the right.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-ink px-5 pb-4 pt-[calc(env(safe-area-inset-top,0px)+1rem)]">
      <div className="flex items-center gap-2">
        <img src={brandLogo} alt="CHZ" className="h-9 w-9 object-contain" />
      </div>

      <div className="flex items-center gap-5 text-white">
        <Link
          to="/personal-center"
          aria-label="Account"
          className="transition-opacity active:opacity-60"
        >
          <UserRound size={22} strokeWidth={1.75} />
        </Link>
        <Link
          to="/customer-service"
          aria-label="Customer service"
          className="transition-opacity active:opacity-60"
        >
          <Headphones size={22} strokeWidth={1.75} />
        </Link>
      </div>
    </header>
  );
}
