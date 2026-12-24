import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_URL, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Support — Where To Poo" };

export default function SupportPage() {
  return (
    <LegalPage title="Support">
      <p>
        Where To Poo shows free public restrooms near you on a map. Here are
        answers to the most common questions.
      </p>

      <h2>The map doesn&apos;t show where I am</h2>
      <p>
        The app needs permission to use your location. On iPhone, open
        Settings, find Where To Poo (or your browser, if you use the website),
        tap Location, and choose &quot;While Using the App&quot;. You can also
        search for a city or address instead.
      </p>

      <h2>A restroom is missing, closed or wrong</h2>
      <p>
        Restroom locations come from OpenStreetMap volunteers and from Where To
        Poo users, so some will be out of date. Tell us using the contact link
        below and we&apos;ll correct it.
      </p>

      <h2>No restrooms appear</h2>
      <p>
        Check that you&apos;re online, then zoom out or move the map. Coverage
        is currently limited to the United States and is thinner in small
        towns.
      </p>

      <h2>Contact</h2>
      <p>
        For anything else, including privacy requests,{" "}
        <a href={CONTACT_URL}>send us a message here</a>. See also our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
