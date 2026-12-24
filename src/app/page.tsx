import { HomeHero } from "@/components/home-hero";
import { NativeShell } from "@/components/native-shell";
import { IS_NATIVE_APP } from "@/lib/platform";

export default function HomePage() {
  return IS_NATIVE_APP ? <NativeShell /> : <HomeHero />;
}
