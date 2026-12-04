import { Link } from "react-router-dom";
import { ArrowRight, BookOpenText, Music, UserRound } from "lucide-react";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Art } from "../../art/Art";

/** Beranda: the first page after the identity form. */
export function HomePage() {
  useDocumentTitle("Beranda");
  const { data } = useSession();
  const firstName = data.profile?.fullName.split(" ")[0] ?? "";

  return (
    <div className="page home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__text">
          <p className="eyebrow eyebrow--light">Beranda · NORMATIF</p>
          <h1 className="home-hero__title" id="home-title">
            Halo, <span>{firstName}</span>!
            <br />
            Selamat datang di NORMATIF
          </h1>
          <p className="home-hero__lead">
            Belajar Norma, Membangun Karakter, Menjadi Warga Cilik yang Kritis! Di sini kamu akan mengamati, menjadi
            detektif norma, bermain peran, lalu merefleksikan dirimu.
          </p>
          <div className="btn-row">
            <Link to="/menu" className="btn btn-cta btn-xl">
              Mulai Belajar
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Art id="cover" className="home-hero__img" listen />
      </section>

      <ul className="home-links">
        <li>
          <Link to="/petunjuk" className="home-link home-link--blue">
            <span className="home-link__icon" aria-hidden="true">
              <BookOpenText />
            </span>
            <span>
              <span className="home-link__title">Petunjuk Penggunaan</span>
              <span className="home-link__text">Cara memakai bahan ajar ini</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to="/pengembang" className="home-link home-link--orange">
            <span className="home-link__icon" aria-hidden="true">
              <UserRound />
            </span>
            <span>
              <span className="home-link__title">Profil Pengembang</span>
              <span className="home-link__text">Kenali pembuat NORMATIF</span>
            </span>
          </Link>
        </li>
      </ul>

      <p className="home-note">
        <Music aria-hidden="true" />
        Musik latar menemani kamu belajar. Kamu bisa mematikan atau menyalakannya dengan tombol musik di bagian atas.
      </p>
    </div>
  );
}
