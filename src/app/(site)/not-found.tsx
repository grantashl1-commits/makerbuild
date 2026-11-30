import { Mark, MarkLine } from "@/components/brand";
import { ArrowLink } from "@/components/ui/bits";

export default function NotFound() {
  return (
    <section className="gridlines flex min-h-svh flex-col items-start justify-center px-gutter">
      <Mark className="original-only mb-10 h-12 w-auto text-cedar" />
      <MarkLine className="navy-only mb-10 h-16 w-auto text-mist" />
      <p className="label mb-6 text-glow">404</p>
      <h1 className="display max-w-[14ch] text-[clamp(3rem,8vw,8rem)] text-paper">
        This page is still <span className="concrete-text">on the boards.</span>
      </h1>
      <div className="mt-12">
        <ArrowLink href="/">Back to home</ArrowLink>
      </div>
    </section>
  );
}
