"use client";

import { useEffect, useState } from "react";
import { IS_NATIVE_APP } from "./platform";

/** Matches the `md` breakpoint Tailwind uses for the desktop notice. */
const PHONE_QUERY = "(max-width: 767px)";

/**
 * Whether we're on a phone-width screen.
 *
 * Returns `null` until the first client render, because the server has no
 * viewport to measure — callers should render a neutral placeholder for that
 * tick so the markup matches and hydration stays quiet.
 *
 * This exists because CSS alone isn't enough here. Hiding the map with
 * `md:hidden` still mounts Leaflet inside a zero-size container, and Leaflet
 * then computes NaN coordinates and throws, taking the whole page down. The
 * map has to not exist on desktop, not merely be invisible.
 */
export function useIsPhone(): boolean | null {
  const [isPhone, setIsPhone] = useState<boolean | null>(null);

  useEffect(() => {
    // The iPhone app is a phone by definition, even on a large one held
    // sideways; it must never show the "open this on your phone" notice.
    if (IS_NATIVE_APP) {
      setIsPhone(true);
      return;
    }

    const query = window.matchMedia(PHONE_QUERY);
    const update = () => setIsPhone(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isPhone;
}
