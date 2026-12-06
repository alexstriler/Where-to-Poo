/**
 * Where the app finds its Supabase project.
 *
 * Both values are public by design: they ship to every visitor's browser, and
 * Row Level Security in supabase/schema.sql is what actually protects the data.
 * They live here so the app works without anyone configuring hosting settings.
 * Environment variables still win, so a different project (or local testing)
 * can override them without a code change.
 *
 * The *secret* key must never appear in this file or anywhere in src/.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://uaaafvgcxzwwnpaevphi.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable__rOK9kskGZ_SrLLuqyI3aQ_JnwyF2Td";
