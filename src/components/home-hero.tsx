import Link from "next/link";

const BUTTON_CLASSES =
  "mt-8 inline-flex items-center gap-3 rounded-full bg-[#0f5c5f] py-4 pr-10 pl-8 text-xl font-bold tracking-[0.2em] text-white uppercase shadow-lg transition active:scale-[0.98] active:bg-[#0b4649]";

/**
 * The front door. The graphic says what the app is; the "Vacant" button —
 * styled after a restroom door's occupancy indicator — takes people to the map.
 *
 * On the website the button is a link to /map. The iPhone app passes `onEnter`
 * instead and swaps screens in place, because it is a single bundled page.
 */
export function HomeHero({ onEnter }: { onEnter?: () => void }) {
  const label = (
    <>
      {/* The little green light on a lavatory lock. */}
      <span
        aria-hidden="true"
        className="h-3.5 w-3.5 rounded-full bg-[#4ade80] shadow-[0_0_10px_2px_rgba(74,222,128,0.7)]"
      />
      Vacant
    </>
  );

  return (
    <main className="pad-safe-top pad-safe-bottom flex min-h-[100dvh] flex-col items-center justify-center bg-mint px-5">
      <div className="flex w-full max-w-2xl flex-col items-center">
        <h1 className="sr-only">Where To Poo</h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/where-to-poo-hero.webp"
          alt="Where To Poo: a map pin with a toilet on it, above a city map"
          width={1536}
          height={1024}
          // The artwork's own background is a soft gradient, so its edges would
          // show as a faint box against the page; fading them blends it in.
          className="h-auto w-full [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_90%,transparent),linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
          fetchPriority="high"
        />

        <p className="mt-2 max-w-sm text-center text-lg leading-snug text-[#0f4f52]">
          Find a free public restroom near you, wherever you are.
        </p>

        {onEnter ? (
          <button type="button" onClick={onEnter} className={BUTTON_CLASSES}>
            {label}
          </button>
        ) : (
          <Link href="/map" className={BUTTON_CLASSES}>
            {label}
          </Link>
        )}

        <p className="mt-4 text-sm text-[#0f4f52]/70">
          Free · No sign-up needed to search
        </p>
      </div>
    </main>
  );
}
