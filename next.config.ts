import type { NextConfig } from "next";

const isIosApp = process.env.NEXT_PUBLIC_APP_TARGET === "ios";

/**
 * Two builds from one codebase:
 *
 * - Website (default): the normal Next.js server build that Vercel deploys.
 * - iPhone app (NEXT_PUBLIC_APP_TARGET=ios): a static export into `out/`,
 *   which Capacitor bundles inside the app so it runs from the phone itself.
 *
 * Files named `*.web.ts(x)` exist only on the website: server routes,
 * middleware, and the sign-in / add / account pages the browse-only app
 * leaves out. The app build doesn't list that extension, so it never sees them.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: isIosApp
    ? ["tsx", "ts"]
    : ["web.tsx", "web.ts", "tsx", "ts"],
  ...(isIosApp ? { output: "export" as const } : {}),
};

export default nextConfig;
