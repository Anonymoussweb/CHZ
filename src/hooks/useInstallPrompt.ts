import { useCallback, useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export type InstallOutcome = "accepted" | "dismissed" | "unavailable";

// Captured as early as the module loads so we don't miss the browser's
// `beforeinstallprompt` event (it fires once, shortly after page load).
let deferredPrompt: BeforeInstallPromptEvent | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    window.dispatchEvent(new Event("pwa:installable"));
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    window.dispatchEvent(new Event("pwa:installed"));
  });
}

/** True when the app is already running as an installed PWA. */
function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    // iOS Safari
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

/**
 * Exposes the native install prompt. `canInstall` is true when the browser has
 * offered installation; `promptInstall` shows the prompt and resolves with the
 * user's choice (or "unavailable" on browsers like iOS Safari that don't fire
 * the event — the caller can then show manual instructions).
 */
export default function useInstallPrompt() {
  const [canInstall, setCanInstall] = useState<boolean>(!!deferredPrompt);
  const [installed, setInstalled] = useState<boolean>(isStandalone());

  useEffect(() => {
    const onAvail = () => setCanInstall(true);
    const onInstalled = () => {
      setCanInstall(false);
      setInstalled(true);
    };
    window.addEventListener("pwa:installable", onAvail);
    window.addEventListener("pwa:installed", onInstalled);
    setCanInstall(!!deferredPrompt);
    return () => {
      window.removeEventListener("pwa:installable", onAvail);
      window.removeEventListener("pwa:installed", onInstalled);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<InstallOutcome> => {
    if (!deferredPrompt) return "unavailable";
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    deferredPrompt = null;
    setCanInstall(false);
    return choice.outcome;
  }, []);

  return { canInstall, installed, promptInstall };
}
