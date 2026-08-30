import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // In production, wire this up to your CRM / email / DisputeFox intake here.
    // For now we log server-side so submissions are visible in deployment logs.
    console.log("New Relentless Credit Builder lead:", {
      receivedAt: new Date().toISOString(),
      ...body,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
