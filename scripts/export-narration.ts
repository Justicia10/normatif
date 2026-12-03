/**
 * Writes every narration clip (id, text, voice role) to scripts/narration.json.
 * Run with: npm run narration:export
 * Then generate the MP3 files with: python scripts/generate_audio.py
 */
import { writeFileSync } from "node:fs";
import { allClips } from "../src/audio/clips";
import { pemantikFilm } from "../src/data/pemantikFilm";

const clips = allClips();
const ids = new Set<string>();
for (const clip of clips) {
  if (ids.has(clip.id)) throw new Error(`Duplicate clip id: ${clip.id}`);
  ids.add(clip.id);
}
writeFileSync(new URL("./narration.json", import.meta.url), JSON.stringify(clips, null, 2) + "\n", "utf8");
console.log(`Exported ${clips.length} clips to scripts/narration.json`);

// Storyboard of the Bab 1 pemantik video, for scripts/make_film.py.
const film = pemantikFilm.scenes.map(({ id, narration }) => ({ id, narration }));
writeFileSync(new URL("./film.json", import.meta.url), JSON.stringify(film, null, 2) + "\n", "utf8");
console.log(`Exported ${film.length} film scenes to scripts/film.json`);
