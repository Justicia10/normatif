import { useEffect } from "react";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · NORMATIF` : "NORMATIF — Norma Interaktif dan Edukatif";
  }, [title]);
}
