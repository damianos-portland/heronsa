import { NextResponse } from "next/server";

// Inquiry endpoint for the Contact Portal (quote / general / project / job /
// meeting). ⚠ Wire to email (e.g. Resend) + CMS/DB persistence at launch.
// Validates input and returns { ok } so the UI works end-to-end today.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, kind } = body ?? {};

    if (!name || typeof name !== "string") {
      return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Valid email is required" }, { status: 400 });
    }

    // TODO: send notification email + persist to CMS/DB.
    console.log(`[inquiry] kind=${kind ?? "general"} from=${email}`);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
