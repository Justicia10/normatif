import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { glossary } from "../../data/glossary";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";

const normalize = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

export function GlossaryPage() {
  useDocumentTitle("Glosarium");
  const [query, setQuery] = useState("");

  const sorted = useMemo(() => [...glossary].sort((a, b) => a.term.localeCompare(b.term, "id")), []);
  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return sorted;
    return sorted.filter((item) => normalize(item.term).includes(q) || normalize(item.definition).includes(q));
  }, [query, sorted]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Kamus Istilah</p>
        <h1>Glosarium</h1>
        <p className="lead">Temukan arti istilah penting yang kamu jumpai di NORMATIF.</p>
      </header>

      <div className="search">
        <label htmlFor="cari-istilah" className="sr-only">
          Cari istilah
        </label>
        <Search className="search__icon" aria-hidden="true" />
        <input
          id="cari-istilah"
          type="search"
          placeholder="Cari istilah, misalnya: norma"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="icon-btn search__clear" onClick={() => setQuery("")} aria-label="Hapus pencarian">
            <X aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="small muted" role="status">
        {query ? `${results.length} istilah ditemukan` : `${results.length} istilah`}
      </p>

      {results.length ? (
        <dl className="glossary">
          {results.map((item) => (
            <div key={item.term} className="glossary__item">
              <dt>{item.term}</dt>
              <dd>{item.definition}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="card empty-state">
          <Search aria-hidden="true" />
          <p>
            Istilah “<strong>{query}</strong>” belum ada di glosarium. Coba kata lain atau tanyakan kepada guru.
          </p>
          <button type="button" className="btn btn-outline" onClick={() => setQuery("")}>
            Tampilkan semua istilah
          </button>
        </div>
      )}

      <PageNav backTo="/menu" />
    </div>
  );
}
