"use client";

import { useState } from "react";
import { searchPlaces, type PlaceResult } from "@/lib/geocode";

/**
 * The search field in the top bar. Searches on submit only — Nominatim's usage
 * policy forbids search-as-you-type — and shows up to five matches to pick from,
 * since "Springfield" alone means a dozen places.
 */
export function PlaceSearch({
  onPick,
  busy,
}: {
  onPick: (place: PlaceResult) => void;
  /** Restrooms are loading; shown when the field is empty. */
  busy: boolean;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceResult[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    // Closes the phone keyboard so the results are visible.
    (document.activeElement as HTMLElement | null)?.blur();

    setSearching(true);
    setError(null);
    setResults(null);
    try {
      const places = await searchPlaces(trimmed);
      if (places.length === 1) {
        pick(places[0]!);
      } else {
        setResults(places);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Search failed.");
    } finally {
      setSearching(false);
    }
  }

  function pick(place: PlaceResult) {
    setResults(null);
    setQuery(place.name);
    onPick(place);
  }

  function clear() {
    setQuery("");
    setResults(null);
    setError(null);
  }

  return (
    <div className="relative min-w-0 flex-1">
      <form
        role="search"
        onSubmit={(event) => void handleSubmit(event)}
        className="flex items-center gap-2 rounded-full bg-paper py-1.5 pr-1.5 pl-4 shadow-md"
      >
        <span aria-hidden="true">🚻</span>
        <input
          type="search"
          enterKeyHint="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (results) setResults(null);
            if (error) setError(null);
          }}
          placeholder="Search a city or address"
          aria-label="Search for a place"
          // 16px stops iOS from zooming the page when the field is focused.
          className="min-w-0 flex-1 bg-transparent py-1 text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted active:bg-mist"
          >
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        ) : (
          busy && <span className="shrink-0 pr-2 text-xs text-muted">Updating…</span>
        )}
        {query && (
          <button
            type="submit"
            disabled={searching}
            className="shrink-0 rounded-full bg-brand px-3.5 py-1.5 text-sm font-semibold text-white active:bg-brand-dark disabled:opacity-60"
          >
            {searching ? "…" : "Go"}
          </button>
        )}
      </form>

      {(results || error) && (
        <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl bg-paper shadow-lg ring-1 ring-line">
          {error && <p className="px-4 py-3 text-sm text-danger">{error}</p>}
          {results && results.length === 0 && (
            <p className="px-4 py-3 text-sm text-muted">
              No places found in the US. Try a city name or a full address.
            </p>
          )}
          {results && results.length > 0 && (
            <ul className="divide-y divide-line">
              {results.map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => pick(place)}
                    className="block w-full px-4 py-3 text-left active:bg-mist"
                  >
                    <span className="block truncate text-sm font-medium">{place.name}</span>
                    {place.context && (
                      <span className="block truncate text-xs text-muted">{place.context}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
