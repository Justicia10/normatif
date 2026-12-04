import { useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { validateIdentity, type IdentityErrors } from "./validation";
import { Art } from "../../art/Art";

export function IdentityPage() {
  useDocumentTitle("Identitas Siswa");
  const { data, dispatch } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = (location.state as { from?: string } | null)?.from ?? "/beranda";

  const [fullName, setFullName] = useState(data.profile?.fullName ?? "");
  const [className, setClassName] = useState(data.profile?.className ?? "");
  const [errors, setErrors] = useState<IdentityErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const classRef = useRef<HTMLInputElement>(null);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateIdentity(fullName, className);
    setErrors(found);
    if (found.fullName) return nameRef.current?.focus();
    if (found.className) return classRef.current?.focus();
    dispatch({ type: "setProfile", profile: { fullName: fullName.trim(), className: className.trim() } });
    navigate(returnTo, { replace: true });
  };

  return (
    <div className="identity">
      <main className="identity__card" id="konten">
        <div className="identity__visual">
          <div className="identity__intro" aria-hidden="true">
            <span className="identity__cloud identity__cloud--a" />
            <span className="identity__cloud identity__cloud--b" />
            <p className="identity__brand">NORMATIF</p>
            <p className="identity__tagline">Belajar Norma, Membangun Karakter, Menjadi Warga Cilik yang Kritis!</p>
          </div>
          <Art id="guide" className="identity__art" decorative />
        </div>
        <div className="identity__body">
          <p className="eyebrow">NORMATIF · Pendidikan Pancasila Kelas V</p>
          <h1 className="identity__title">
            Selamat Datang, <span>Duta Norma!</span>
          </h1>
          <p className="identity__lead">Sebelum memulai pembelajaran, silakan isi identitas dirimu terlebih dahulu!</p>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="fullName">Nama Lengkap</label>
              <input
                ref={nameRef}
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="off"
                maxLength={80}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                placeholder="Contoh: Siti Aminah"
              />
              {errors.fullName && (
                <p className="field__error" id="fullName-error">
                  {errors.fullName}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="className">Kelas</label>
              <input
                ref={classRef}
                id="className"
                name="className"
                type="text"
                autoComplete="off"
                maxLength={30}
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                aria-invalid={!!errors.className}
                aria-describedby={errors.className ? "className-error" : "className-help"}
                placeholder="Contoh: V A"
              />
              {errors.className ? (
                <p className="field__error" id="className-error">
                  {errors.className}
                </p>
              ) : (
                <p className="field__help" id="className-help">
                  Tulis kelas dan rombelmu, misalnya V A atau 5B.
                </p>
              )}
            </div>

            <p className="privacy-note">
              <ShieldCheck aria-hidden="true" />
              Nama dan kelas hanya disimpan di perangkat ini untuk menandai progres belajarmu.
            </p>

            <div className="form__actions">
              <Link to="/" className="btn btn-outline">
                <ArrowLeft aria-hidden="true" />
                Kembali
              </Link>
              <button type="submit" className="btn btn-cta">
                Lanjut
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
