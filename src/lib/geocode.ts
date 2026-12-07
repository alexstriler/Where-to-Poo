import type { Coords } from "./types";

/**
 * Place search ("geocoding") via OpenStreetMap's Nominatim service: free, no
 * account and no API key.
 *
 * Nominatim's usage policy forbids search-as-you-type, so callers must only
 * search when the user submits. The browser's Referer identifies the app, as
 * the policy requires.
 * https://operations.osmfoundation.org/policies/nominatim/
 */
const ENDPOINT = "https://nominatim.openstreetmap.org/search";

/**
 * The restroom data currently covers the United States only, so searching
 * elsewhere would land on an empty map. Widen this when the data does.
 */
const COUNTRY_CODES = "us";

export interface PlaceResult {
  id: string;
  /** The place itself, e.g. "San Diego". */
  name: string;
  /** Where it is, e.g. "San Diego County, California". */
  context: string;
  center: Coords;
  /** South-west and north-east corners, so a city fits the screen. */
  bounds: [[number, number], [number, number]] | null;
}

interface NominatimRow {
  place_id: number;
  lat: string;
  lon: string;
  name?: string;
  display_name: string;
  boundingbox?: [string, string, string, string];
}

export async function searchPlaces(query: string): Promise<PlaceResult[]> {
  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "5",
    countrycodes: COUNTRY_CODES,
  });

  const response = await fetch(`${ENDPOINT}?${params}`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error("Place search is unavailable right now. Try again shortly.");
  }

  const rows = (await response.json()) as NominatimRow[];
  return rows.map((row) => {
    const parts = row.display_name.split(", ");
    const name = row.name?.trim() || parts[0] || row.display_name;
    // Drop the name itself and the trailing country from the description.
    const context = parts
      .filter((part, index) => !(index === 0 && part === name))
      .filter((part) => part !== "United States")
      .join(", ");

    const box = row.boundingbox?.map(Number);
    const bounds =
      box && box.length === 4 && box.every(Number.isFinite)
        ? ([
            [box[0]!, box[2]!],
            [box[1]!, box[3]!],
          ] as [[number, number], [number, number]])
        : null;

    return {
      id: String(row.place_id),
      name,
      context,
      center: { lat: Number(row.lat), lng: Number(row.lon) },
      bounds,
    };
  });
}
