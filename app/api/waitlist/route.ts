import { NextResponse } from "next/server";
import {
  isValidEmail,
  normalizeEmail,
  normalizeSource,
} from "@/lib/waitlist";

interface WaitlistBody {
  email?: unknown;
  source?: unknown;
  website?: unknown;
}

export async function POST(request: Request) {
  let body: WaitlistBody;

  try {
    body = (await request.json()) as WaitlistBody;
  } catch {
    return NextResponse.json(
      { success: false, message: "Enter a valid email address." },
      { status: 400 },
    );
  }

  // Honeypot submissions get a normal response to avoid teaching bots.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true });
  }

  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { success: false, message: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Waitlist API is missing Supabase environment variables.");
    return NextResponse.json(
      { success: false, message: "We could not save your email. Try again." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/marketing_waitlist_signups?on_conflict=email`,
      {
        method: "POST",
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=ignore-duplicates,return=minimal",
        },
        body: JSON.stringify({
          email,
          source: normalizeSource(body.source),
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      console.error("Supabase waitlist insert failed:", response.status, detail);
      throw new Error("Supabase insert failed");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Waitlist signup failed:", error);
    return NextResponse.json(
      { success: false, message: "We could not save your email. Try again." },
      { status: 500 },
    );
  }
}
