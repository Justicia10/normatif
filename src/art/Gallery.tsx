import { Art } from "./Art";
import { scenes, type ArtId } from "./scenes";

/** Development-only page listing every illustration (route /galeri-ilustrasi in `npm run dev`). */
export function Gallery() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 12, padding: 12 }}>
      {(Object.keys(scenes) as ArtId[]).map((id) => (
        <figure key={id} style={{ margin: 0, background: "#fff", borderRadius: 12, overflow: "hidden" }}>
          <Art id={id} listen />
          <figcaption style={{ padding: 6, fontWeight: 800 }}>{id}</figcaption>
        </figure>
      ))}
    </div>
  );
}
