import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

/**
 * Server-side client bound to the request's cookies, so Server Components and
 * Route Handlers see the signed-in user. Returns null when Supabase isn't
 * configured, which callers treat as "signed out".
 */
export async function getSupabaseServerClient(): Promise<SupabaseClient | null> {
  const url = SUPABASE_URL;
  const anonKey = SUPABASE_PUBLISHABLE_KEY;
  if (!url || !anonKey) return null;

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // The middleware refreshes the session instead, so this is safe.
        }
      },
    },
  });
}
