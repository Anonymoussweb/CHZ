import { Bell, Menu } from "lucide-react";
import { NOTICE_TEXT } from "../data";

/**
 * Marquee-style announcement bar with a quick-actions menu trigger.
 */
export default function NoticeBar() {
  return (
    <section className="px-4 pt-5">
      <div className="rounded-2xl bg-gradient-to-b from-[#1f1a0d] to-[#141414] px-4 py-3">
        <div className="flex items-center gap-3">
          <Bell size={20} className="shrink-0 text-gold" />
          <p className="flex-1 truncate text-[13px] font-semibold text-white">
            {NOTICE_TEXT}
          </p>
        </div>

        <div className="mt-3 flex justify-center">
          <button
            aria-label="Open menu"
            className="rounded-md p-1 text-gold transition-opacity active:opacity-60"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
