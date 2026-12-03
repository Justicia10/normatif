import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BookMarked, X } from "lucide-react";
import { splitGlossaryTerms } from "../lib/glossaryTerms";
import { glossaryClips } from "../audio/clips";
import { playSfx } from "../audio/sfx";
import { SpeakButton } from "./ui";
import type { GlossaryTerm } from "../types";

/**
 * Lesson text in which glossary words can be tapped to see what they mean.
 * Use only for plain text that is not inside another button or link.
 */
export function GlossaryText({ text, skip }: { text: string; skip?: string[] }) {
  return (
    <>
      {splitGlossaryTerms(text, skip).map((part, i) =>
        typeof part === "string" ? <Fragment key={i}>{part}</Fragment> : <TermButton key={i} label={part.match} term={part.term} />,
      )}
    </>
  );
}

function TermButton({ label, term }: { label: string; term: GlossaryTerm }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`term${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => {
          if (!open) playSfx("page");
          setOpen((v) => !v);
        }}
      >
        {label}
        <span className="sr-only"> (lihat arti)</span>
      </button>
      {open && (
        <TermPopover
          term={term}
          anchor={buttonRef}
          onClose={(refocus) => {
            setOpen(false);
            if (refocus) buttonRef.current?.focus();
          }}
        />
      )}
    </>
  );
}

function TermPopover({
  term,
  anchor,
  onClose,
}: {
  term: GlossaryTerm;
  anchor: React.RefObject<HTMLButtonElement>;
  onClose: (refocus: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; above: boolean } | null>(null);

  useLayoutEffect(() => {
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const box = ref.current?.getBoundingClientRect();
      if (!a || !box) return;
      const margin = 12;
      const left = Math.min(Math.max(margin, a.left + a.width / 2 - box.width / 2), window.innerWidth - box.width - margin);
      const above = a.bottom + box.height + 16 > window.innerHeight && a.top - box.height - 16 > 0;
      setPos({ top: above ? a.top - box.height - 10 : a.bottom + 10, left, above });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [anchor]);

  // Focus the popover once it is placed (it is hidden until then, and hidden elements cannot take focus).
  const placed = pos !== null;
  useEffect(() => {
    if (placed) ref.current?.focus();
  }, [placed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose(true);
        return;
      }
      // Keep Tab inside the small popover (it may sit above a modal's focus trap).
      const box = ref.current;
      if (e.key !== "Tab" || !box || !box.contains(document.activeElement)) return;
      const items = Array.from(box.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === box)) {
        e.preventDefault();
        e.stopPropagation();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        e.stopPropagation();
        first.focus();
      } else {
        e.stopPropagation();
      }
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target) || anchor.current?.contains(target)) return;
      if ((target as Element).closest?.(".reading-bar")) return;
      onClose(false);
    };
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [anchor, onClose]);

  const titleId = `term-${term.term.replace(/\s+/g, "-").toLowerCase()}`;
  const content: ReactNode = (
    <div
      ref={ref}
      className={`term-pop${pos?.above ? " is-above" : ""}`}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      style={pos ? { top: pos.top, left: pos.left } : { visibility: "hidden", top: 0, left: 0 }}
    >
      <div className="term-pop__head">
        <BookMarked aria-hidden="true" />
        <p className="term-pop__title" id={titleId}>
          {term.term}
        </p>
        <button type="button" className="term-pop__close" aria-label="Tutup" onClick={() => onClose(true)}>
          <X aria-hidden="true" />
        </button>
      </div>
      <p className="term-pop__def">{term.definition}</p>
      <div className="term-pop__actions">
        <SpeakButton id={`istilah-${term.term}`} clips={glossaryClips(term)} />
        <Link to="/glosarium" className="term-pop__link">
          Buka Glosarium
        </Link>
      </div>
    </div>
  );
  return createPortal(content, document.body);
}
