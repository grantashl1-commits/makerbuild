import { LOCKUP, MARK, WORDMARK } from "./brand-paths";
import { MARK_LINE, MARK_LINE_BOLD } from "./brand-line";

type P = { className?: string; title?: string };

/* ---------- Original (charred timber) marks ---------- */

export function Mark({ className, title = "Maker Build" }: P) {
  return (
    <svg viewBox={MARK.viewBox} className={className} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={MARK.d} />
    </svg>
  );
}

export function Wordmark({ className, title = "Maker Build" }: P) {
  return (
    <svg viewBox={WORDMARK.viewBox} className={className} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={WORDMARK.d} />
    </svg>
  );
}

export function Lockup({ className, title = "Maker Build" }: P) {
  return (
    <svg viewBox={LOCKUP.viewBox} className={className} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={LOCKUP.d} />
    </svg>
  );
}

/* ---------- Navy + bone line logo (preview) ----------
   The original interlocking gables at the same pitch, drawn as single lines
   (the right gable passes under the left). Wordmark: wide-tracked caps where
   the A is a gable at the mark's pitch with a collar-tie crossbar.
   Generated outlines live in brand-line.ts. */

type ShapeData = { viewBox: string; d: string };

export function Shape({ shape, className, title = "Maker Build" }: P & { shape: ShapeData }) {
  return (
    <svg viewBox={shape.viewBox} className={className} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={shape.d} />
    </svg>
  );
}

/** Line mark. `bold` is the small-size cut (bullets, badges, favicon). */
export function MarkLine({ className, title, bold = false }: P & { bold?: boolean }) {
  return <Shape shape={bold ? MARK_LINE_BOLD : MARK_LINE} className={className} title={title} />;
}

export const ratio = (shape: ShapeData) => {
  const [, , w, h] = shape.viewBox.split(" ").map(Number);
  return w / h;
};
