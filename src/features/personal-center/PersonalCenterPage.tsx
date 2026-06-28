import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SubPageHeader from "@/components/layout/SubPageHeader";
import Toggle from "@/components/common/Toggle";
import { useToast } from "@/components/common/Toast";
import useInstallPrompt from "@/hooks/useInstallPrompt";
import ProfileCard from "./components/ProfileCard";
import { USER_PROFILE, MENU_ITEMS } from "./data";

/**
 * Personal Center: profile summary + settings/menu list. Opened from the
 * account icon in the home header.
 */
export default function PersonalCenterPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { promptInstall } = useInstallPrompt();
  const [demoEnabled, setDemoEnabled] = useState(false);

  const handleMenuClick = async (key: string) => {
    if (key === "install") {
      const result = await promptInstall();
      if (result === "unavailable") {
        showToast("Open browser menu → Add to Home Screen");
      } else if (result === "accepted") {
        showToast("Installing app...");
      }
      return;
    }
    if (key === "logout") {
      localStorage.removeItem("chz_logged_in");
      localStorage.removeItem("chz_user");
      showToast("Logged out");
      navigate("/login");
      return;
    }
    if (key === "security") {
      navigate("/security-center");
      return;
    }
    if (key === "authentication") {
      navigate("/authenticate");
      return;
    }
    if (key === "invite") {
      navigate("/invite");
      return;
    }
    if (key === "support") {
      navigate("/customer-service");
      return;
    }
    if (key === "platform") {
      navigate("/platform-introduction");
      return;
    }
    if (key === "help") {
      navigate("/help-center");
    }
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#2a2008] via-ink to-ink">
      {/* Fixed header — stays pinned while the body below scrolls */}
      <SubPageHeader title="Personal Center" transparent />

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-10">
        <ProfileCard user={USER_PROFILE} />

        <div className="mt-6">
          {/* Demo toggle row */}
          <div className="flex items-center justify-between border-b border-white/10 py-4">
            <span className="text-base text-white">Demo</span>
            <Toggle checked={demoEnabled} onChange={setDemoEnabled} label="Demo mode" />
          </div>

          {MENU_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleMenuClick(item.key)}
              className="flex w-full items-center justify-between border-b border-white/10 py-4 text-left transition-opacity active:opacity-60"
            >
              <span className="text-base text-white">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
