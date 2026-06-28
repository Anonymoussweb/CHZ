import type { LucideIcon } from "lucide-react";

interface ComingSoonProps {
  title: string;
  icon: LucideIcon;
}

/**
 * Lightweight placeholder used by tabs that aren't built out yet.
 */
export default function ComingSoon({ title, icon: Icon }: ComingSoonProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-light to-gold text-ink">
        <Icon size={28} />
      </div>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <p className="text-sm text-gray-400">This screen is coming soon.</p>
    </div>
  );
}
