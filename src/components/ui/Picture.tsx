import Image from "next/image";
import type { Media } from "@/content/types";

/** Fills its (positioned) parent. Use for cover-style imagery. */
export function Fill({
  media,
  sizes = "100vw",
  priority,
  className = "",
}: {
  media: Media;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={80}
      className={`object-cover ${className}`}
    />
  );
}

/** Keeps the image's natural aspect ratio (falls back to 4:3). */
export function Picture({ media, sizes = "100vw", className = "" }: { media: Media; sizes?: string; className?: string }) {
  const w = media.width ?? 1600;
  const h = media.height ?? 1200;
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={w}
      height={h}
      sizes={sizes}
      quality={80}
      className={`h-auto w-full ${className}`}
    />
  );
}
