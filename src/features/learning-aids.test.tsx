import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { GlossaryText } from "../components/GlossaryText";
import { splitGlossaryTerms } from "../lib/glossaryTerms";
import { sentenceAround } from "../lib/sentences";
import { wordAt } from "../audio/voice";
import { wordTimings } from "../audio/timings";
import { allClips } from "../audio/clips";
import { badges, earnedBadgeIds } from "../data/badges";
import { pemantikFilm } from "../data/pemantikFilm";
import { chapterOne, pemantikQuestions } from "../data/chapterOne";
import { createDefaultSession } from "../lib/storage";
import { sessionReducer } from "../state/session";

describe("reading highlight", () => {
  it("finds the spoken word from flat timings", () => {
    const t = [100, 400, 0, 5, 400, 900, 6, 12];
    expect(wordAt(t, 50)).toBeNull();
    expect(wordAt(t, 200)).toEqual([0, 5]);
    expect(wordAt(t, 950)).toEqual([6, 12]);
  });

  it("shows only the sentence around the spoken word", () => {
    const text = "Norma itu aturan. Aturan membuat tertib!";
    const [from, to] = sentenceAround(text, text.indexOf("membuat"));
    expect(text.slice(from, to).trim()).toBe("Aturan membuat tertib!");
  });

  it("every recorded clip has word timings that point into its text", () => {
    for (const clip of allClips()) {
      const t = wordTimings[clip.id];
      expect(t, clip.id).toBeDefined();
      expect(t.length % 4).toBe(0);
      for (let i = 0; i < t.length; i += 4) {
        expect(t[i + 3]).toBeLessThanOrEqual(clip.text.length);
        expect(clip.text.slice(t[i + 2], t[i + 3]).length).toBeGreaterThan(0);
      }
    }
  });
});

describe("glossary terms in lesson text", () => {
  it("links the longest term once, on whole words only", () => {
    const parts = splitGlossaryTerms("Norma hukum dibuat lembaga. Norma hukum wajib ditaati. Normal saja.");
    const terms = parts.filter((p) => typeof p !== "string");
    expect(terms).toHaveLength(1);
    expect(terms[0]).toMatchObject({ match: "Norma hukum", term: { term: "Norma Hukum" } });
    expect(parts.map((p) => (typeof p === "string" ? p : p.match)).join("")).toBe(
      "Norma hukum dibuat lembaga. Norma hukum wajib ditaati. Normal saja.",
    );
  });

  it("can skip a term (e.g. the card's own title)", () => {
    const parts = splitGlossaryTerms("Norma Hukum berlaku untuk semua.", ["Norma Hukum"]);
    expect(parts.every((p) => typeof p === "string")).toBe(true);
  });

  it("opens the meaning in a popover and closes it with Escape", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <p>
          <GlossaryText text="Setiap orang punya hak dan kewajiban." />
        </p>
      </MemoryRouter>,
    );
    const term = screen.getByRole("button", { name: /^hak/i });
    fireEvent.click(term);
    const dialog = screen.getByRole("dialog", { name: "Hak" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Buka Glosarium" })).toHaveAttribute("href", "/glosarium");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(term).toHaveFocus();
  });
});

describe("badges", () => {
  it("are derived from the child's own chapter progress", () => {
    let s = sessionReducer(createDefaultSession(), {
      type: "setProfile",
      profile: { fullName: "Sari", className: "V B" },
    });
    expect(earnedBadgeIds(s)).toEqual([]);
    s = sessionReducer(s, { type: "submitQuiz" });
    expect(earnedBadgeIds(s)).toEqual(["bab-4"]);
    s = sessionReducer(s, { type: "resetQuiz" });
    expect(earnedBadgeIds(s)).toEqual([]);
  });

  it("cover every chapter and the reflection, with unique names", () => {
    expect(badges.map((b) => b.section)).toEqual(["bab-1", "bab-2", "bab-3", "bab-4", "refleksi"]);
    expect(new Set(badges.map((b) => b.name)).size).toBe(badges.length);
  });
});

describe("Bab 1 pemantik video", () => {
  it("is a local file with captions, and its script ends with the source questions", () => {
    expect(chapterOne.videoSrc).toMatch(/^video\/.+\.mp4$/);
    expect(chapterOne.videoCaptionsSrc).toMatch(/^video\/.+\.vtt$/);
    expect(pemantikFilm.reviewRequired).toBe(true);
    const last = pemantikFilm.scenes[pemantikFilm.scenes.length - 1].narration;
    for (const q of pemantikQuestions) expect(last).toContain(q);
  });
});

describe("background music", () => {
  it("remembers the on/off choice and never throws without Web Audio", async () => {
    const { isMusicOn, setMusicOn, startMusic, duckMusic } = await import("../audio/music");
    expect(isMusicOn()).toBe(true);
    setMusicOn(false);
    expect(window.localStorage.getItem("normatif:v1:music")).toBe("off");
    expect(isMusicOn()).toBe(false);
    setMusicOn(true);
    expect(() => {
      startMusic();
      duckMusic("video", true);
      duckMusic("video", false);
    }).not.toThrow();
  });
});
