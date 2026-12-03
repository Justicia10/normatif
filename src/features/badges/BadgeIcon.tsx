import { Drama, Eye, Lock, NotebookPen, Search, Trophy, type LucideIcon } from "lucide-react";
import type { Badge, BadgeId } from "../../data/badges";

const icons: Record<BadgeId, LucideIcon> = {
  "bab-1": Eye,
  "bab-2": Search,
  "bab-3": Drama,
  "bab-4": Trophy,
  refleksi: NotebookPen,
};

/** Round medal with ribbon. Not-yet-earned badges are drawn as a soft outline with a lock. */
export function BadgeIcon({ badge, earned, size = 72 }: { badge: Badge; earned: boolean; size?: number }) {
  const Icon = earned ? icons[badge.id] : Lock;
  return (
    <span className={`badge-icon badge-icon--${badge.tone}${earned ? " is-earned" : ""}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 72 72" className="badge-icon__medal">
        <path className="badge-icon__ribbon" d="M22 44 14 68l10-4 6 8 6-20zM50 44l8 24-10-4-6 8-6-20z" />
        <circle className="badge-icon__rim" cx="36" cy="32" r="27" />
        <circle className="badge-icon__face" cx="36" cy="32" r="21" />
        {earned && <path className="badge-icon__shine" d="M22 22a18 18 0 0 1 12-8" />}
      </svg>
      <Icon className="badge-icon__glyph" />
    </span>
  );
}
