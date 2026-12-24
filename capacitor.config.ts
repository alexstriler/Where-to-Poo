import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Packages the static export in `out/` as the iPhone app. See docs/IPHONE.md.
 */
const config: CapacitorConfig = {
  // Permanent once the first build is uploaded to Apple — change it before
  // then if you want a different one.
  appId: "com.alexstriler.wheretopoo",
  appName: "Where To Poo",
  webDir: "out",
  // OpenStreetMap's tile and search servers require apps to identify
  // themselves; a web view sends no Referer, so the User-Agent has to.
  appendUserAgent: "WhereToPoo/1.0 (+https://where-to-poo-eight.vercel.app)",
  ios: {
    contentInset: "never",
    backgroundColor: "#d0f6e7",
  },
};

export default config;
