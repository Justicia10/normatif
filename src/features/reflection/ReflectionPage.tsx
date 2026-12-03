import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, Handshake, Home, Lightbulb, Shield, Target, UserRound, Users } from "lucide-react";
import { reflectionClosing, reflectionQuestions } from "../../data/reflection";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { Modal } from "../../components/Modal";
import { SummaryActions } from "../../components/SummaryActions";
import { Feedback, NumberBadge } from "../../components/ui";
import { playSfx } from "../../audio/sfx";

const questionIcons = [Lightbulb, Users, Shield, Target];

export function ReflectionPage() {
  useDocumentTitle("Jurnal Refleksi dan Komitmen");
  const { data, dispatch, saveOk } = useSession();
  const [finishedOpen, setFinishedOpen] = useState(false);
  useEffect(() => dispatch({ type: "visit", section: "refleksi" }), [dispatch]);

  const filled =
    data.reflection.answers.filter((a) => a.trim()).length + data.reflection.commitments.filter((c) => c.trim()).length;
  const totalFields = data.reflection.answers.length + data.reflection.commitments.length;

  return (
    <div className="page">
      <header className="page-head page-head--split">
        <div>
          <p className="eyebrow">Merefleksi · Mindful & Joyful</p>
          <h1>Jurnal Refleksi dan Komitmen</h1>
          <p className="lead">
            Renungkan pengalaman belajarmu dengan jujur. Tidak ada jawaban benar atau salah di sini.
          </p>
        </div>
        <p className={`save-state${saveOk ? "" : " save-state--warn"}`} role="status">
          {saveOk ? <CircleCheck aria-hidden="true" /> : null}
          {saveOk ? "Tersimpan otomatis di perangkat ini" : "Belum bisa menyimpan otomatis — unduh ringkasanmu"}
          <span className="save-state__count">
            {filled}/{totalFields} kolom terisi
          </span>
        </p>
      </header>

      <div className="grid-2 grid-2--wide">
        <section className="card stack" aria-labelledby="jurnal-refleksi">
          <h2 id="jurnal-refleksi" className="section-title section-title--navy">
            <span className="section-title__icon" aria-hidden="true">
              <UserRound />
            </span>
            Jurnal Refleksi Diri
          </h2>
          <ol className="journal">
            {reflectionQuestions.map((question, i) => {
              const Icon = questionIcons[i] ?? Lightbulb;
              return (
                <li key={question} className="journal__item">
                  <label htmlFor={`refleksi-${i}`} className="journal__q">
                    <NumberBadge n={i + 1} />
                    <span>{question}</span>
                    <Icon className="journal__icon" aria-hidden="true" />
                  </label>
                  <textarea
                    id={`refleksi-${i}`}
                    rows={4}
                    maxLength={1500}
                    placeholder="Tulis jawabanmu di sini..."
                    value={data.reflection.answers[i] ?? ""}
                    onChange={(e) => dispatch({ type: "setReflectionAnswer", index: i, text: e.target.value })}
                  />
                </li>
              );
            })}
          </ol>
        </section>

        <section className="card card--orange stack" aria-labelledby="jurnal-komitmen">
          <h2 id="jurnal-komitmen" className="section-title section-title--orange">
            <span className="section-title__icon" aria-hidden="true">
              <Handshake />
            </span>
            Jurnal Komitmen Warga Taat Norma
          </h2>
          <p className="label">Tiga janji aksi nyata saya:</p>
          <ol className="journal">
            {data.reflection.commitments.map((commitment, i) => (
              <li key={i} className="journal__item">
                <label htmlFor={`janji-${i}`} className="journal__q">
                  <NumberBadge n={i + 1} tone="orange" />
                  <span>Janji aksi nyata ke-{i + 1}</span>
                </label>
                <textarea
                  id={`janji-${i}`}
                  rows={3}
                  maxLength={600}
                  placeholder={i === 0 ? "Contoh: Saya akan mengantre dengan tertib di kantin." : "Tulis janjimu di sini..."}
                  value={commitment}
                  onChange={(e) => dispatch({ type: "setCommitment", index: i, text: e.target.value })}
                />
              </li>
            ))}
          </ol>
        </section>
      </div>

      <p className="closing-banner">
        <Users aria-hidden="true" />
        {reflectionClosing}
      </p>

      {filled === 0 && (
        <Feedback kind="info" title="Jurnal masih kosong">
          Kamu boleh mengisi sebagian dulu. Jawabanmu tersimpan dan bisa dilanjutkan kapan saja.
        </Feedback>
      )}

      <div className="action-bar">
        <SummaryActions />
        <button
          type="button"
          className="btn btn-success"
          onClick={() => {
            playSfx("fanfare");
            dispatch({ type: "finishReflection" });
            setFinishedOpen(true);
          }}
        >
          <CircleCheck aria-hidden="true" />
          Selesai
        </button>
        <Link to="/menu" className="btn btn-primary">
          <Home aria-hidden="true" />
          Menu Utama
        </Link>
      </div>

      <PageNav />

      <Modal
        open={finishedOpen}
        onClose={() => setFinishedOpen(false)}
        title="Terima kasih, Duta Norma!"
        tone="green"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setFinishedOpen(false)}>
              Tetap di sini
            </button>
            <Link to="/menu" className="btn btn-primary">
              <Home aria-hidden="true" />
              Menu Utama
            </Link>
          </>
        }
      >
        <div className="stack">
          <p>
            Kamu sudah menyelesaikan perjalanan belajar NORMATIF. Ingat janji aksi nyatamu dan terapkan di rumah serta di
            sekolah, ya!
          </p>
          {filled < totalFields && (
            <p className="small muted">
              Masih ada {totalFields - filled} kolom yang kosong. Kamu bisa melengkapinya nanti.
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
}
