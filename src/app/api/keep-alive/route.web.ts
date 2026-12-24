import { NextResponse } from "next/server";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase/config";

/**
 * Called once a day by the Vercel cron in vercel.json.
 *
 * Supabase pauses free projects after a week without activity, and a paused
 * database means an app that silently shows nothing. One tiny read a day keeps
 * it awake at no cost.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/restrooms?select=id&limit=1`,
    { headers: { apikey: SUPABASE_PUBLISHABLE_KEY }, cache: "no-store" },
  );

  return NextResponse.json(
    { ok: response.ok, status: response.status },
    { status: response.ok ? 200 : 502 },
  );
}
