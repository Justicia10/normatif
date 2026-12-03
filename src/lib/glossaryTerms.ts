import { glossary } from "../data/glossary";
import type { GlossaryTerm } from "../types";

// Longest terms first, so "Norma Hukum" wins over "Norma".
const terms = [...glossary].sort((a, b) => b.term.length - a.term.length);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = new RegExp(`(?<![\\p{L}])(${terms.map((t) => escape(t.term)).join("|")})(?![\\p{L}])`, "giu");
const byLower = new Map(terms.map((t) => [t.term.toLowerCase(), t]));

export type TextPart = string | { match: string; term: GlossaryTerm };

/** Split text into plain parts and glossary terms. Each term is linked once per text (its first use). */
export function splitGlossaryTerms(text: string, skip: string[] = []): TextPart[] {
  const parts: TextPart[] = [];
  const seen = new Set(skip.map((s) => s.toLowerCase()));
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const term = byLower.get(m[0].toLowerCase());
    if (!term || seen.has(term.term.toLowerCase())) continue;
    seen.add(term.term.toLowerCase());
    if (m.index! > last) parts.push(text.slice(last, m.index));
    parts.push({ match: m[0], term });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
