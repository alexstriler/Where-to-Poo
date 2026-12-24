import type { Metadata } from "next";
import { CONTACT_URL, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy — Where To Poo" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        Where To Poo helps you find public restrooms. This policy covers the
        Where To Poo website and the Where To Poo iPhone app. The short version:
        we use your location only to show restrooms near you, we don&apos;t
        show ads, and we don&apos;t track you or sell anything about you.
      </p>

      <h2>Your location</h2>
      <p>
        If you allow it, the app reads your device&apos;s location to centre the
        map and show how far away each restroom is. To find restrooms, the app
        sends the coordinates of the map area you are looking at to our
        database. We do not store your location, build a history of where you
        have been, or link it to your identity. You can refuse or turn off
        location access at any time in your device settings and still use the
        app by moving the map or searching for a place.
      </p>

      <h2>Searches</h2>
      <p>
        When you search for a city or address, the text you type is sent to
        OpenStreetMap&apos;s search service to look up where that place is.
      </p>

      <h2>Accounts</h2>
      <p>
        The iPhone app has no accounts and no sign-in. On the website, signing
        in is optional and only needed to add a restroom or vote. If you sign
        in with Google, Google shares your name, email address and profile
        picture with us, and we store them with your account along with the
        restrooms and votes you contribute. Contributions are shown publicly
        without your name or email. Contact us to have your account and contributions deleted.
      </p>

      <h2>Services we rely on</h2>
      <p>
        These providers process requests on our behalf and, like all internet
        services, see technical details such as your IP address:
      </p>
      <ul>
        <li>Supabase stores the restroom database.</li>
        <li>Vercel hosts the website.</li>
        <li>
          OpenStreetMap provides the map images and place search. Its servers
          see which map areas your device loads.
        </li>
      </ul>

      <h2>What we don&apos;t do</h2>
      <ul>
        <li>No advertising and no advertising identifiers.</li>
        <li>No analytics or tracking across apps or websites.</li>
        <li>No selling or sharing of personal information.</li>
      </ul>

      <h2>Children</h2>
      <p>
        Where To Poo is a general-audience app and is not directed at children
        under 13. We do not knowingly collect personal information from
        children.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, the new version will be posted on this page with
        a new date. Questions or requests:{" "}
        <a href={CONTACT_URL}>contact us here</a>.
      </p>
    </LegalPage>
  );
}
