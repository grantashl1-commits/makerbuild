import { NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { Resend } from "resend";

// Contact form handler.
// - Emails the enquiry to CONTACT_TO_EMAIL (info@makerbuild.co.nz) via Resend.
// - Optionally saves a copy as an "Enquiries" document in Sanity (shows in the
//   Studio, no extra service needed) when SANITY_API_WRITE_TOKEN is set.
// - Or, alternatively, in Supabase (table: enquiries, see supabase/migrations).
// Both are skipped gracefully when their env vars aren't set, so the demo works
// before the client's accounts are connected.

type Enquiry = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  projectType?: string;
  message: string;
};

const clean = (v: unknown, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend it worked.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const e: Enquiry = {
    firstName: clean(body.firstName, 100),
    lastName: clean(body.lastName, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    projectType: clean(body.projectType, 100),
    message: clean(body.message),
  };

  if (!e.firstName || !e.lastName || !e.email || !e.message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const tasks: Promise<unknown>[] = [];

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const rows: [string, string][] = [
      ["Name", `${e.firstName} ${e.lastName}`],
      ["Email", e.email],
      ["Phone", e.phone || "-"],
      ["Project type", e.projectType || "-"],
    ];
    tasks.push(
      resend.emails
        .send({
          from: process.env.CONTACT_FROM_EMAIL || "Maker Build Website <onboarding@resend.dev>",
          to: (process.env.CONTACT_TO_EMAIL || "info@makerbuild.co.nz").split(","),
          replyTo: e.email,
          subject: `New website enquiry from ${e.firstName} ${e.lastName}`,
          text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${e.message}`,
          html: `<table style="font-family:Arial,sans-serif;font-size:14px">${rows
            .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#777">${k}</td><td>${esc(v)}</td></tr>`)
            .join("")}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(e.message)}</p>`,
        })
        .then((r) => {
          if (r.error) throw new Error(r.error.message);
        })
    );
  }

  const sanityProject = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (sanityProject && process.env.SANITY_API_WRITE_TOKEN) {
    const writer = createClient({
      projectId: sanityProject,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01",
      token: process.env.SANITY_API_WRITE_TOKEN,
      useCdn: false,
    });
    tasks.push(
      writer.create({
        _type: "enquiry",
        receivedAt: new Date().toISOString(),
        name: `${e.firstName} ${e.lastName}`,
        email: e.email,
        phone: e.phone || undefined,
        projectType: e.projectType || undefined,
        message: e.message,
      })
    );
  }

  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    tasks.push(
      fetch(`${process.env.SUPABASE_URL}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          first_name: e.firstName,
          last_name: e.lastName,
          email: e.email,
          phone: e.phone || null,
          project_type: e.projectType || null,
          message: e.message,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Supabase insert failed: ${r.status}`);
      })
    );
  }

  if (!tasks.length) {
    console.info("[contact] No RESEND_API_KEY / Sanity token / SUPABASE_URL set; enquiry not delivered:", { ...e, message: e.message.slice(0, 80) });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const results = await Promise.allSettled(tasks);
  const failed = results.filter((r) => r.status === "rejected") as PromiseRejectedResult[];
  failed.forEach((f) => console.error("[contact]", f.reason));
  if (failed.length === results.length) {
    return NextResponse.json({ error: "We couldn't send that just now. Please email info@makerbuild.co.nz." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
