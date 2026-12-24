import type { NextConfig } from "next";

/**
 * Two builds from one codebase:
 *
 * - Website (default): the normal Next.js server build that Vercel deploys.
 * - iPhone app (NEXT_PUBLIC_APP_TARGET=ios): a static export into `out/`,
 *   which Capacitor bundles inside the app so it runs from the phone itself.
 *   Run it with `yarn build:ios`, never directly — see scripts/build-ios.mjs.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.NEXT_PUBLIC_APP_TARGET === "ios"
    ? { output: "export" as const }
    : {}),
};

export default nextConfig;
