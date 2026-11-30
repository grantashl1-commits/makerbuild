// Live Instagram feed for the "Follow the crew" grid.
//
// Two ways to connect it (set ONE in the hosting environment):
//
// 1. BEHOLD_FEED_URL (recommended, no maintenance)
//    Create a free feed at behold.so, connect @maker_build_nz, and paste the
//    JSON feed URL. Behold handles Meta's token refreshes for you.
//
// 2. INSTAGRAM_ACCESS_TOKEN
//    A long-lived token from Meta's "Instagram API with Instagram Login"
//    (Business or Creator account). Tokens expire after 60 days unless
//    refreshed, so option 1 is simpler for a client site.
//
// Until either is set, the grid shows the bundled Facebook photos.

import * as local from "@/content/site";

export type FeedItem = { id: string; src: string; alt: string; href: string };

const clip = (s?: string) => (s ? s.replace(/\s+/g, " ").trim().slice(0, 120) : "Maker Build on Instagram");

export async function getSocialFeed(limit = 10): Promise<{ items: FeedItem[]; live: boolean }> {
  try {
    if (process.env.BEHOLD_FEED_URL) {
      const res = await fetch(process.env.BEHOLD_FEED_URL, { next: { revalidate: 3600 } });
      if (res.ok) {
        const json = (await res.json()) as { posts?: Record<string, unknown>[] } | Record<string, unknown>[];
        const posts = Array.isArray(json) ? json : json.posts ?? [];
        const items = posts
          .map((p): FeedItem | null => {
            const sizes = p.sizes as Record<string, { mediaUrl?: string }> | undefined;
            const src = (sizes?.large?.mediaUrl ?? sizes?.medium?.mediaUrl ?? (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl)) as string | undefined;
            if (!src) return null;
            return { id: String(p.id), src, alt: clip((p.prunedCaption ?? p.caption) as string | undefined), href: String(p.permalink ?? local.settings.instagram) };
          })
          .filter((x): x is FeedItem => Boolean(x))
          .slice(0, limit);
        if (items.length) return { items, live: true };
      }
    } else if (process.env.INSTAGRAM_ACCESS_TOKEN) {
      const url = new URL("https://graph.instagram.com/me/media");
      url.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink");
      url.searchParams.set("limit", String(limit + 4));
      url.searchParams.set("access_token", process.env.INSTAGRAM_ACCESS_TOKEN);
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (res.ok) {
        const json = (await res.json()) as { data?: { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string }[] };
        const items = (json.data ?? [])
          .map((p) => ({ id: p.id, src: (p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url) ?? "", alt: clip(p.caption), href: p.permalink }))
          .filter((p) => p.src)
          .slice(0, limit);
        if (items.length) return { items, live: true };
      }
    }
  } catch (err) {
    console.error("[social] feed unavailable, using bundled photos", err);
  }
  return {
    live: false,
    items: local.life.slice(0, limit).map((m, i) => ({ id: m.src, src: m.src, alt: m.alt, href: i % 2 ? local.settings.instagram : local.settings.facebook })),
  };
}
