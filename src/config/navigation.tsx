import { Home, LineChart, CircleDollarSign, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  /** Route path used by react-router */
  path: string;
  /** Label shown under the icon in the bottom navigation */
  label: string;
  icon: LucideIcon;
}

/**
 * Single source of truth for the bottom navigation tabs.
 * Add a route + page component when introducing a new tab.
 */
export const NAV_ITEMS: NavItem[] = [
  { path: "/", label: "Home", icon: Home },
  { path: "/quotes", label: "Quotes", icon: LineChart },
  { path: "/trade", label: "Trade", icon: CircleDollarSign },
  { path: "/assets", label: "My Assets", icon: UserRound },
];
