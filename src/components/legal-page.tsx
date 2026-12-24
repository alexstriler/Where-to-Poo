import Link from "next/link";

/** Shared frame for the plain-text pages (privacy, support). */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-[100dvh] bg-mist px-5 py-10">
      <article className="mx-auto max-w-2xl rounded-2xl bg-paper p-7 shadow-sm ring-1 ring-line sm:p-10">
        <Link href="/" className="text-sm font-medium text-brand-dark">
          ‹ Where To Poo
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">{title}</h1>
        {updated && <p className="mt-1 text-sm text-muted">Last updated {updated}</p>}
        <div className="mt-6 space-y-4 text-base leading-relaxed [&_a]:text-brand-dark [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc">
          {children}
        </div>
      </article>
    </main>
  );
}

/** Where people can reach us. One place, so both pages always agree. */
export const CONTACT_URL = "https://github.com/alexstriler/Where-to-Poo/issues";
