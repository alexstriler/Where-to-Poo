/**
 * Builds the iPhone app's web bundle into `out/`.
 *
 * The app is a static, browse-only, single-page build, so the parts of the
 * site that need a server or belong only to the website can't be part of it.
 * Rather than complicating the website build, this script sets those files
 * aside, builds, and always puts them back — even if the build fails.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";

/** Website-only: server routes, middleware, and pages the app leaves out. */
const WEB_ONLY = [
  "src/middleware.ts",
  "src/app/api",
  "src/app/auth",
  "src/app/add",
  "src/app/login",
  "src/app/me",
  "src/app/map",
  "src/app/privacy",
  "src/app/support",
];
const HOME_PAGE = "src/app/page.tsx";
const NATIVE_HOME_PAGE = "src/native/page.tsx";
const STASH = ".ios-build-stash";

function restore() {
  if (!existsSync(STASH)) return;
  for (const path of [...WEB_ONLY, HOME_PAGE]) {
    const stashed = join(STASH, path);
    if (!existsSync(stashed)) continue;
    rmSync(path, { recursive: true, force: true });
    mkdirSync(dirname(path), { recursive: true });
    renameSync(stashed, path);
  }
  rmSync(STASH, { recursive: true, force: true });
}

// A previous run that was interrupted may have left files set aside.
restore();

let status = 1;
try {
  for (const path of [...WEB_ONLY, HOME_PAGE]) {
    if (!existsSync(path)) continue;
    const stashed = join(STASH, path);
    mkdirSync(dirname(stashed), { recursive: true });
    renameSync(path, stashed);
  }
  cpSync(NATIVE_HOME_PAGE, HOME_PAGE);

  // Stale type stubs from a website build would point at the set-aside files.
  rmSync(".next", { recursive: true, force: true });

  const result = spawnSync("next", ["build"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, NEXT_PUBLIC_APP_TARGET: "ios" },
  });
  status = result.status ?? 1;
} finally {
  restore();
  // The app build's type stubs would be just as stale for the website.
  rmSync(".next", { recursive: true, force: true });
}

process.exit(status);
