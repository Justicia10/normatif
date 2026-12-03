import { useState } from "react";
import { Download, Printer, Save } from "lucide-react";
import { Modal } from "./Modal";
import { Feedback } from "./ui";
import { useSession } from "../state/SessionContext";
import { buildSummaryText, downloadText, summaryFileName } from "../lib/summary";

/** "Simpan / Unduh Ringkasan" button with print and text-download options. */
export function SummaryActions({ className = "btn btn-cta" }: { className?: string }) {
  const { data, saveOk } = useSession();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "downloaded" | "failed">("idle");

  const onDownload = () => {
    const ok = downloadText(summaryFileName(data), buildSummaryText(data));
    setStatus(ok ? "downloaded" : "failed");
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setStatus("idle");
          setOpen(true);
        }}
      >
        <Save aria-hidden="true" />
        Simpan / Unduh Ringkasan
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Simpan / Unduh Ringkasan"
        tone="orange"
        footer={
          <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
            Tutup
          </button>
        }
      >
        <div className="stack">
          {saveOk ? (
            <Feedback kind="success" title="Jawabanmu sudah tersimpan otomatis">
              Tersimpan di perangkat ini. Kamu juga bisa mencetak atau mengunduh ringkasannya.
            </Feedback>
          ) : (
            <Feedback kind="retry" title="Penyimpanan otomatis tidak tersedia">
              Unduh atau cetak ringkasan sekarang agar jawabanmu tidak hilang.
            </Feedback>
          )}
          <div className="option-grid">
            <button type="button" className="option-card" onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              <strong>Cetak / Simpan PDF</strong>
              <span>Buka jendela cetak. Pilih printer atau “Simpan sebagai PDF”.</span>
            </button>
            <button type="button" className="option-card" onClick={onDownload}>
              <Download aria-hidden="true" />
              <strong>Unduh File Teks</strong>
              <span>Simpan ringkasan sebagai file .txt di perangkat ini.</span>
            </button>
          </div>
          {status === "downloaded" && (
            <Feedback kind="success" title="Ringkasan sudah diunduh">
              Cari file <strong>{summaryFileName(data)}</strong> di folder unduhan.
            </Feedback>
          )}
          {status === "failed" && (
            <Feedback kind="retry" title="Unduhan belum berhasil">
              Coba pilih “Cetak / Simpan PDF”, atau minta bantuan guru.
            </Feedback>
          )}
        </div>
      </Modal>
    </>
  );
}
