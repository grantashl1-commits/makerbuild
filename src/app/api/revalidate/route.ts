import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

// Called by a Sanity webhook whenever content is published, so edits show
// on the live site within seconds. Configure the webhook URL as
//   https://www.makerbuild.co.nz/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret") ?? req.headers.get("x-revalidate-secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true, at: Date.now() });
}
