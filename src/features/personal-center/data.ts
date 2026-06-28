import avatarImg from "@/assets/images/avatar.png";

/**
 * Static content for the Personal Center screen. Swap for real user/session
 * data later — only this file changes.
 */

export interface UserProfile {
  email: string;
  id: string;
  vipLevel: number;
  certified: boolean;
  /** Shown inside the status pill, e.g. "advanced certification". */
  certificationLabel: string;
  avatar: string;
}

export const USER_PROFILE: UserProfile = {
  email: "azharowc@gmail.com",
  id: "CJUAMIJ3N800",
  vipLevel: 1,
  certified: true,
  certificationLabel: "advanced certification",
  avatar: avatarImg,
};

export interface MenuItem {
  key: string;
  label: string;
}

/** Tappable rows shown below the "Demo" toggle. */
export const MENU_ITEMS: MenuItem[] = [
  { key: "security", label: "Security Center" },
  { key: "authentication", label: "Authentication" },
  { key: "invite", label: "Invite Friends" },
  { key: "support", label: "Online Service" },
  { key: "platform", label: "Platform Introduction" },
  { key: "help", label: "Help Center" },
  { key: "install", label: "Download App" },
  { key: "clear-cache", label: "Clear Cache" },
  { key: "logout", label: "Log Out" },
];
