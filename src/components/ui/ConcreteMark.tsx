/**
 * The Maker Build "M" cast in board-formed concrete. Used as the bullet in
 * eyebrows and as the separator in scrolling banners.
 */
export function ConcreteMark({ className = "h-3 w-[1.15em]" }: { className?: string }) {
  return <span aria-hidden className={`concrete-mark inline-block shrink-0 ${className}`} />;
}
