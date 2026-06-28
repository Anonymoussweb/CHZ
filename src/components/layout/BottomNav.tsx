import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/config/navigation";

/**
 * Fixed bottom tab bar. The active tab is highlighted in brand gold.
 */
export default function BottomNav() {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-20 border-t border-white/5 bg-[#1b1b1b]/95 backdrop-blur">
      <ul className="flex items-stretch justify-around px-2 pb-[calc(env(safe-area-inset-bottom,0px)+0.5rem)] pt-2">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <li key={path} className="flex-1">
            <NavLink
              to={path}
              end={path === "/"}
              className="flex flex-col items-center gap-1 py-1.5 text-[11px]"
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={22}
                    strokeWidth={1.75}
                    className={isActive ? "text-gold" : "text-gray-400"}
                  />
                  <span className={isActive ? "text-gold" : "text-gray-400"}>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
