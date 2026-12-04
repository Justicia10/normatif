/**
 * Every part of the website has its own colour "world", so children can tell at a glance
 * where they are (Bab 1 is yellow, Bab 2 green, and so on). Colours live in styles/theme.css.
 */
export type World = "bab-1" | "bab-2" | "bab-3" | "bab-4" | "refleksi" | "info" | "menu";

const byPath: Record<string, World> = {
  "/bab-1": "bab-1",
  "/bab-2": "bab-2",
  "/bab-3": "bab-3",
  "/bab-4": "bab-4",
  "/hasil": "bab-4",
  "/refleksi": "refleksi",
  "/petunjuk": "info",
  "/orientasi": "info",
  "/glosarium": "info",
  "/daftar-isi": "info",
};

export function worldOf(path: string): World {
  return byPath[path] ?? "menu";
}
