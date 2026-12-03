import type { SectionId } from "../types";

export type FlowPage = {
  path: string;
  title: string;
  shortTitle: string;
  sectionId?: SectionId;
};

/**
 * Linear learning flow:
 * Petunjuk → Orientasi → Bab 1 → Bab 2 → Bab 3 → Bab 4 → Hasil → Refleksi.
 */
export const learningFlow: FlowPage[] = [
  { path: "/petunjuk", title: "Petunjuk Penggunaan", shortTitle: "Petunjuk", sectionId: "petunjuk" },
  { path: "/orientasi", title: "CP, TP, dan ITP", shortTitle: "Orientasi", sectionId: "orientasi" },
  { path: "/bab-1", title: "Bab 1 — Fenomena dan Konsep Dasar Norma", shortTitle: "Bab 1", sectionId: "bab-1" },
  { path: "/bab-2", title: "Bab 2 — Eksplorasi Empat Macam Norma", shortTitle: "Bab 2", sectionId: "bab-2" },
  { path: "/bab-3", title: "Bab 3 — Zona Simulasi Role Playing", shortTitle: "Bab 3", sectionId: "bab-3" },
  { path: "/bab-4", title: "Bab 4 — Kuis Evaluasi Berpikir Kritis", shortTitle: "Bab 4", sectionId: "bab-4" },
  { path: "/hasil", title: "Hasil Evaluasi", shortTitle: "Hasil" },
  { path: "/refleksi", title: "Jurnal Refleksi dan Komitmen", shortTitle: "Refleksi", sectionId: "refleksi" },
];

export function flowIndex(path: string): number {
  return learningFlow.findIndex((page) => page.path === path);
}

export function neighbours(path: string): { prev?: FlowPage; next?: FlowPage } {
  const index = flowIndex(path);
  if (index === -1) return {};
  return {
    prev: index > 0 ? learningFlow[index - 1] : undefined,
    next: index < learningFlow.length - 1 ? learningFlow[index + 1] : undefined,
  };
}

export const sectionIds: SectionId[] = [
  "petunjuk",
  "orientasi",
  "bab-1",
  "bab-2",
  "bab-3",
  "bab-4",
  "refleksi",
];

export const sectionLabels: Record<SectionId, string> = {
  petunjuk: "Petunjuk Penggunaan",
  orientasi: "CP, TP, dan ITP",
  "bab-1": "Bab 1",
  "bab-2": "Bab 2",
  "bab-3": "Bab 3",
  "bab-4": "Bab 4",
  refleksi: "Refleksi",
};
