import { projectId } from "../../../../sanity/env";
import { Studio } from "./Studio";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!projectId) {
    return (
      <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "12vh auto", padding: 24, lineHeight: 1.6, color: "#ebe6dd", background: "#0e0e0d" }}>
        <h1 style={{ fontWeight: 400 }}>Maker Build Studio</h1>
        <p>The content studio is ready but not connected to a Sanity project yet.</p>
        <ol>
          <li>Create a free project at sanity.io/manage.</li>
          <li>Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and dataset) to the environment.</li>
          <li>Run <code>npm run seed:sanity</code> to load the current site content.</li>
        </ol>
        <p>Full steps are in <code>docs/CMS.md</code>.</p>
      </main>
    );
  }
  return <Studio />;
}
