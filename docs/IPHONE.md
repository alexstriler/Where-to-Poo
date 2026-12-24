# The iPhone app

The iPhone app is the same code as the website, built as a static bundle and
packaged with [Capacitor](https://capacitorjs.com) so it runs from the phone
itself rather than loading the website.

## What's different from the website

| | Website | iPhone app |
| --- | --- | --- |
| Find restrooms, search, directions | Yes | Yes |
| Sign in, add a restroom, vote | Yes | **No (browse-only for now)** |
| Location | Browser permission | Native iOS permission |
| Screens | Separate pages (`/`, `/map`, ...) | One bundled page that swaps screens |

Browse-only is deliberate. Apple's rules on sign-in (Guideline 4.8), in-app
account deletion (5.1.1(v)) and user-posted content (1.2) only apply once those
features exist, so they'll be added together in a later version.

The switch is the `NEXT_PUBLIC_APP_TARGET=ios` build flag, read in
`src/lib/platform.ts`. `scripts/build-ios.mjs` sets the website-only files
aside while the app builds, then puts them back; the app's single page is
`src/native/page.tsx`.

## Build it on a Mac

You need a Mac with **Xcode 26 or later** (Apple's requirement for App Store
uploads) and Node 22 or later.

```bash
yarn install
yarn build:ios        # builds the bundle and copies it into ios/
npx cap open ios      # opens the project in Xcode
```

In Xcode:

1. Click **App** in the left sidebar, then the **Signing & Capabilities** tab.
   Choose your Apple Developer **Team**.
2. To try it: pick an iPhone simulator (or your plugged-in iPhone) at the top
   and press **Run** (the play button).
3. To send it to Apple: choose **Any iOS Device** at the top, then
   **Product → Archive**, then **Distribute App → App Store Connect**.

Every time the web code changes, run `yarn build:ios` again before archiving,
and raise the build number (**General → Build**) for each upload.

## Things that are fixed in the project

- **Bundle ID** `com.alexstriler.wheretopoo` (`capacitor.config.ts` and the
  Xcode project). It becomes permanent with the first upload to Apple, so change
  it before then if you want a different one.
- **iPhone only, portrait only.**
- **Location reason** shown in the permission pop-up: `Info.plist` →
  `NSLocationWhenInUseUsageDescription`.
- **Icon and launch screen**: `ios/App/App/Assets.xcassets`.

## Automatic check

`.github/workflows/ios.yml` compiles the app on a Mac for every change and saves
a simulator screenshot. It doesn't sign or upload anything.

## Before submitting to Apple

- Privacy policy: `/privacy`, support page: `/support` on the website. Both
  addresses go into the App Store listing.
- The map uses OpenStreetMap's public tile servers, which are meant for light
  use. Before the app gets popular, switch the tile URL in
  `src/components/restroom-map.tsx` to a provider with an app-friendly plan.
