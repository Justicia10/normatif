import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Drama, Hand, Scale, Sparkles, Star, Target } from "lucide-react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { developer } from "../../data/developer";

const icons = { book: BookOpen, drama: Drama, scale: Scale };

/** "Tentang Pengembang": who made NORMATIF. */
export function DeveloperPage() {
  useDocumentTitle("Tentang Pengembang");
  return (
    <div className="page dev-page">
      <div className="dev-page__top">
        <Link to="/beranda" className="btn btn-primary">
          <ArrowLeft aria-hidden="true" />
          Kembali ke Beranda
        </Link>
      </div>

      <header className="dev-head">
        <Sparkles className="dev-head__spark" aria-hidden="true" />
        <h1 className="dev-head__title">
          <Star aria-hidden="true" />
          Tentang Pengembang
          <Star aria-hidden="true" />
        </h1>
        <p className="dev-head__sub">Kenali lebih dekat kreator di balik NORMATIF!</p>
      </header>

      <section className="dev-card" aria-labelledby="dev-name">
        <div className="dev-avatar" aria-hidden="true">
          <span>{developer.initials}</span>
        </div>
        <div className="dev-card__body">
          <p className="dev-hello">
            <Hand aria-hidden="true" /> Halo!
          </p>
          <h2 className="dev-name" id="dev-name">
            {developer.name}
          </h2>
          <p className="dev-role">{developer.role}</p>
          <p className="dev-about">{developer.about}</p>
          <ul className="dev-highlights">
            {developer.highlights.map((h) => {
              const Icon = icons[h.icon];
              return (
                <li key={h.text} className={`dev-chip dev-chip--${h.tone}`}>
                  <span className="dev-chip__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  {h.text}
                </li>
              );
            })}
          </ul>
          <div className="dev-goal">
            <p className="dev-goal__label">Tujuan Pengembangan:</p>
            <p className="dev-goal__text">
              <Target aria-hidden="true" />
              {developer.goal}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
