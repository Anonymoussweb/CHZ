import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SubPageHeaderProps {
  title: string;
  /** Optional transparent variant so the page gradient shows through. */
  transparent?: boolean;
  /** Optional element rendered on the right (e.g. a records icon). */
  right?: ReactNode;
}

/**
 * Centered title with a back button. Navigates to the previous route.
 */
export default function SubPageHeader({ title, transparent, right }: SubPageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header
      className={[
        "sticky top-0 z-20 grid grid-cols-[auto_1fr_auto] items-center px-4 pb-4 pt-[calc(env(safe-area-inset-top,0px)+1rem)]",
        transparent ? "bg-transparent" : "bg-ink",
      ].join(" ")}
    >
      <button
        onClick={() => navigate(-1)}
        aria-label="Go back"
        className="text-white transition-opacity active:opacity-60"
      >
        <ArrowLeft size={22} />
      </button>

      <h1 className="text-center text-lg font-bold text-white">{title}</h1>

      {/* Right slot (falls back to a spacer to keep the title centered) */}
      {right ?? <span className="w-[22px]" />}
    </header>
  );
}
