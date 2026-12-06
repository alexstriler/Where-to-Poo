import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

const url = SUPABASE_URL;
const anonKey = SUPABASE_PUBLISHABLE_KEY;

/**
 * True once a Supabase project is wired up. Until then the app runs on the
 * built-in sample restrooms so every screen is usable with no cloud accounts.
 */
export const isSupabaseConfigured = Boolean(url && anonKey);

let cached: SupabaseClient | null = null;

/** Browser-side client, or null when Supabase isn't configured yet. */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  cached ??= createBrowserClient(url, anonKey);
  return cached;
}
