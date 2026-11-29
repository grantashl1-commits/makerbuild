import { LOCKUP, MARK, WORDMARK } from "./brand-paths";

type P = { className?: string; title?: string };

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
