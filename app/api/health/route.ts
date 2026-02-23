import { NextResponse } from "next/server";

/**
 * Contoh endpoint health check.
 * Berguna untuk monitoring dan readiness probe.
 */
export async function GET() {
  return NextResponse.json({ status: "ok", timestamp: Date.now() });
}
