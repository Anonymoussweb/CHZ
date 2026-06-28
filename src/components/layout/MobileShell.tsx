import type { ReactNode } from "react";

/**
 * Centers everything in a phone-sized column on larger screens and gives the
 * app its dark canvas. Shared by every layout so the framing stays consistent.
 */
export default function MobileShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full justify-center bg-[#e9edf5]">
      <div className="relative flex h-[100dvh] w-full max-w-mobile flex-col overflow-hidden bg-ink shadow-2xl">
        {children}
      </div>
    </div>
  );
}
