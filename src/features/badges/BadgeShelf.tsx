import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Award } from "lucide-react";
import { badges, earnedBadgeIds } from "../../data/badges";
import { useSession } from "../../state/SessionContext";
import { BadgeIcon } from "./BadgeIcon";

/** "Koleksi Lencana": the child's own milestones on the main menu. */
export function BadgeShelf() {
  const { data } = useSession();
  const earned = new Set(earnedBadgeIds(data));
  const { hash } = useLocation();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (hash !== "#lencana") return;
    const t = window.setTimeout(() => ref.current?.scrollIntoView({ block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [hash]);
  return (
    <section className="badge-shelf" id="lencana" ref={ref} aria-labelledby="badge-heading" tabIndex={-1}>
      <div className="badge-shelf__head">
        <Award aria-hidden="true" />
        <div>
          <h2 id="badge-heading">Koleksi Lencanaku</h2>
          <p>
            {earned.size === 0
              ? "Selesaikan setiap bab untuk mengumpulkan lencana. Tidak ada yang terlambat, belajarlah sesuai langkahmu."
              : earned.size === badges.length
                ? "Hebat! Semua lencana sudah terkumpul. Terima kasih sudah belajar dengan sungguh-sungguh."
                : `${earned.size} dari ${badges.length} lencana sudah kamu kumpulkan. Ayo lanjutkan!`}
          </p>
        </div>
      </div>
      <ul className="badge-shelf__list">
        {badges.map((b) => {
          const got = earned.has(b.id);
          return (
            <li key={b.id} className={`badge-tile${got ? " is-earned" : ""}`}>
              <BadgeIcon badge={b} earned={got} />
              <p className="badge-tile__name">{b.name}</p>
              <p className="badge-tile__status">{got ? "Sudah didapat" : "Belum didapat"}</p>
              <p className="badge-tile__text">{got ? b.earnedText : b.howTo}</p>
              {!got && (
                <Link to={b.path} className="badge-tile__go">
                  Ayo ke sana<span className="sr-only">: {b.name}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
