import { Link } from "react-router-dom";
import { BookOpen, Play } from "lucide-react";
import { product } from "../../data/curriculum";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Art } from "../../art/Art";

export function CoverPage() {
  useDocumentTitle("");
  const { data } = useSession();
  const returning = data.profile !== null;

  return (
    <div className="cover">
      <div className="cover__wave" aria-hidden="true" />
      <main className="cover__inner" id="konten">
        <div className="cover__text">
          <p className="cover__subject">
            {product.subject} — {product.grade}
          </p>
          <h1 className="cover__title">{product.name}</h1>
          <p className="cover__longname">{product.longName}</p>
          <div className="cover__tagline">
            <BookOpen aria-hidden="true" />
            <p>{product.tagline}</p>
          </div>
          <p className="cover__what">
            Di sini kamu akan mengamati fenomena sehari-hari, mengenal empat macam norma, menjadi detektif
            pelanggaran norma, bermain peran, mengerjakan kuis, lalu menulis refleksi dan janji aksi nyata.
          </p>
          <div className="cover__actions">
            <Link to={returning ? "/beranda" : "/identitas"} className="btn btn-cta btn-xl">
              <span className="btn-xl__icon" aria-hidden="true">
                <Play />
              </span>
              {returning ? "Lanjutkan Belajar" : "Mulai Belajar"}
            </Link>
            {returning && (
              <p className="cover__welcome">
                Selamat datang kembali, <strong>{data.profile?.fullName}</strong>!
              </p>
            )}
          </div>
        </div>
        <figure className="cover__art">
          <Art id="cover" listen />
        </figure>
      </main>
    </div>
  );
}
