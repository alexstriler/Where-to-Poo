"use client";

import { useState } from "react";
import { HomeHero } from "./home-hero";
import { MapScreen } from "./map-screen";

/**
 * The whole iPhone app. It is one bundled page that swaps between the home
 * screen and the map in place, so it never depends on how the phone's local
 * file server resolves URLs like /map.
 */
export function NativeShell() {
  const [screen, setScreen] = useState<"home" | "map">("home");

  return screen === "home" ? (
    <HomeHero onEnter={() => setScreen("map")} />
  ) : (
    <MapScreen />
  );
}
