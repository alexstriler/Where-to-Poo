import { NativeShell } from "@/components/native-shell";

/**
 * The iPhone app's only page. scripts/build-ios.mjs puts this in place of
 * src/app/page.tsx for the duration of the app build.
 */
export default function NativeAppPage() {
  return <NativeShell />;
}
