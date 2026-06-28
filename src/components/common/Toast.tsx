import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export const useToast = () => useContext(ToastContext);

/**
 * App-wide toast. Lives above the router so messages survive route changes
 * (e.g. showing "Logged out" right after navigating to the login page).
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-[100] -translate-x-1/2">
          <div className="animate-[fadeIn_0.15s_ease-out] rounded-full bg-black/85 px-5 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur">
            {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}
