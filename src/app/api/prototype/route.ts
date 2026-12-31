import { NextResponse } from "next/server";

/**
 * Clean API endpoint foundation for future SMTP / Resend email delivery.
 * Currently validates input and returns an honest "prepared" response so
 * zero submissions are silently dropped or falsely claimed as sent.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      businessType?: string;
      goal?: string;
      name?: string;
      contact?: string;
    };

    if (!body.name?.trim() || !body.contact?.trim() || !body.goal?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    // Wire Resend / SMTP provider here using process.env when launching production mail
    return NextResponse.json({
      ok: true,
      mode: "prepared",
      message: "Brief validated. Direct email handoff ready for hello@eshdigital.net.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
