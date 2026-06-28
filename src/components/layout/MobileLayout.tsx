import { useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import MobileShell from "./MobileShell";
import BottomNav from "./BottomNav";

/**
 * Layout for the main tabs: a scrolling body + fixed BottomNav. Each tab page
 * renders its own header (logo bar, page title, etc.) so headers can differ
 * per tab.
 */
export default function MobileLayout() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const firstRender = useRef(true);

  // Brief overlay on every tab switch so navigating feels like it's loading
  // data from an API instead of swapping static screens instantly.
  // useLayoutEffect runs before paint, so the new page never flashes
  // uncovered for a frame before the loader appears.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <MobileShell>
      <main className="no-scrollbar relative flex-1 overflow-y-auto pb-24">
        {loading && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-ink/70 backdrop-blur-sm">
            <Loader2 size={30} className="animate-spin text-gold" />
          </div>
        )}
        <Outlet />
      </main>

      <BottomNav />
    </MobileShell>
  );
}
