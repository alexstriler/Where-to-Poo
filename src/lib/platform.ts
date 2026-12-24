/**
 * Which product this build is.
 *
 * The same code ships two ways: the website (default), and the iPhone app,
 * built with NEXT_PUBLIC_APP_TARGET=ios and packaged by Capacitor. The value is
 * fixed at build time, so the unused side is dropped from each bundle.
 */
export const IS_NATIVE_APP = process.env.NEXT_PUBLIC_APP_TARGET === "ios";

/**
 * The iPhone app is browse-only for now: no sign-in, adding or voting. Apple's
 * rules on sign-in (4.8), account deletion (5.1.1(v)) and user-posted content
 * (1.2) only apply once those exist, so they arrive together in a later
 * release rather than piecemeal.
 */
export const BROWSE_ONLY = IS_NATIVE_APP;
