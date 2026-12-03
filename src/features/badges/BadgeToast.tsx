import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { badges, earnedBadgeIds, type BadgeId } from "../../data/badges";
import { useSession } from "../../state/SessionContext";
import { playSfx } from "../../audio/sfx";
import { BadgeIcon } from "./BadgeIcon";

/**
 * Small, non-blocking celebration when a badge is earned during this visit.
 * Badges already earned when the page loads are not announced again.
 */
export function BadgeToast() {
  const { data } = useSession();
  const earned = earnedBadgeIds(data);
  const key = earned.join(",");
  const previous = useRef<Set<BadgeId> | null>(null);
  const [shown, setShown] = useState<BadgeId | null>(null);

  useEffect(() => {
    const now = new Set(key ? (key.split(",") as BadgeId[]) : []);
    const before = previous.current;
    previous.current = now;
    if (!before) return;
    const fresh = [...now].find((id) => !before.has(id));
    if (fresh) {
      setShown(fresh);
      window.setTimeout(() => playSfx("sparkle"), 700);
    }
  }, [key]);

  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setShown(null), 8000);
    return () => window.clearTimeout(t);
  }, [shown]);

  const badge = badges.find((b) => b.id === shown);
  return (
    <div className="badge-toast-region" role="status" aria-live="polite">
      {badge && (
        <div className="badge-toast" key={badge.id}>
          <BadgeIcon badge={badge} earned size={64} />
          <div className="badge-toast__text">
            <p className="badge-toast__eyebrow">Lencana baru!</p>
            <p className="badge-toast__name">{badge.name}</p>
            <p>{badge.earnedText}</p>
            <Link to="/menu#lencana" className="badge-toast__link" onClick={() => setShown(null)}>
              Lihat koleksi lencana
            </Link>
          </div>
          <button type="button" className="badge-toast__close" aria-label="Tutup pemberitahuan lencana" onClick={() => setShown(null)}>
            <X aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
