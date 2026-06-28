import { Outlet } from "react-router-dom";
import MobileShell from "./MobileShell";

/**
 * Layout for sub-pages (e.g. Personal Center). Provides only the phone shell;
 * each page manages its own fixed header and scrolling body so headers can
 * stay pinned while content scrolls beneath them.
 */
export default function PlainLayout() {
  return (
    <MobileShell>
      <Outlet />
    </MobileShell>
  );
}
