import { describe, expect, it } from "vitest";
import { splitSentences } from "./voice";
import { isMuted, playSfx, setMuted } from "./sfx";
import { scenes } from "../art/scenes";
import { artCatalog } from "../art/catalog";

describe("narration helpers", () => {
  it("splits text into sentences for natural pauses", () => {
    expect(splitSentences("Aku duluan, ya! Hei, itu antrean. Kita sudah menunggu.")).toEqual([
      "Aku duluan, ya!",
      "Hei, itu antrean.",
      "Kita sudah menunggu.",
    ]);
  });

  it("keeps a single sentence intact", () => {
    expect(splitSentences("  Norma adalah aturan.  ")).toEqual(["Norma adalah aturan."]);
  });
});

describe("sound effects", () => {
  it("remembers the mute switch and never throws without Web Audio", () => {
    setMuted(true);
    expect(isMuted()).toBe(true);
    expect(() => playSfx("correct")).not.toThrow();
    setMuted(false);
    expect(isMuted()).toBe(false);
    expect(() => playSfx("correct")).not.toThrow();
  });
});

describe("illustrations", () => {
  it("every illustration has a spoken caption", () => {
    for (const id of Object.keys(scenes) as Array<keyof typeof scenes>) {
      expect(artCatalog[id].caption.length).toBeGreaterThan(10);
    }
  });
});

describe("recorded narration", () => {
  it("every clip has a unique id and a recorded file", async () => {
    const { allClips } = await import("./clips");
    const { recordedClips } = await import("./recorded");
    const clips = allClips();
    expect(new Set(clips.map((c) => c.id)).size).toBe(clips.length);
    for (const clip of clips) expect(recordedClips[clip.id]).toBe(`audio/${clip.id}.mp3`);
  });
});
