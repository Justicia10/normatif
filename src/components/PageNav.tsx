import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import { neighbours } from "../lib/sections";

type PageNavProps = {
  /** Override the "Lanjut" target, e.g. to skip to a specific page. */
  nextTo?: string;
  nextLabel?: string;
  /** Extra hint shown above the buttons (e.g. what is still unfinished). */
  note?: string;
  backTo?: string;
};

/** Linear navigation: Kembali · Menu Utama · Lanjut. */
export function PageNav({ nextTo, nextLabel = "Lanjut", note, backTo }: PageNavProps) {
  const { pathname } = useLocation();
  const { prev, next } = neighbours(pathname);
  const back = backTo ?? prev?.path ?? "/menu";
  const forward = nextTo ?? next?.path;

  return (
    <nav className="page-nav" aria-label="Navigasi halaman">
      {note && <p className="page-nav__note">{note}</p>}
      <div className="page-nav__row">
        <Link to={back} className="btn btn-outline">
          <ArrowLeft aria-hidden="true" />
          Kembali
        </Link>
        <Link to="/menu" className="btn btn-ghost page-nav__menu">
          <Home aria-hidden="true" />
          Menu Utama
        </Link>
        {forward && (
          <Link to={forward} className="btn btn-cta">
            {nextLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}
