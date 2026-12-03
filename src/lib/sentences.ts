/** The sentence around `index` in `text` (so long clips show one sentence at a time). */
export function sentenceAround(text: string, index: number): [number, number] {
  const enders = /[.!?…]/;
  let start = index;
  while (start > 0 && !(enders.test(text[start - 1]) && /\s/.test(text[start] ?? ""))) start -= 1;
  let end = index;
  while (end < text.length && !(enders.test(text[end]) && (end + 1 >= text.length || /\s/.test(text[end + 1])))) end += 1;
  return [start, Math.min(text.length, end + 1)];
}
