import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "../components/icons";

export const metadata: Metadata = {
  title: "Nie ma tu takiego kadru",
  description:
    "Ten adres nie prowadzi do żadnej strony w serwisie Frames by Fotek.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

/**
 * Brandowany 404: ten sam język, co reszta strony — czarna montażownia,
 * znacznik klatki, jeden fioletowy akcent. Dwa wyjścia: start i portfolio.
 */
export default function NotFound() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell flex h-[72px] items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label="FRAMES BY FOTEK — strona główna"
          >
            <span
              aria-hidden="true"
              className="relative grid h-8 w-8 place-items-center rounded-[4px] border border-line"
            >
              <span className="font-mono text-[11px] text-paper">F/F</span>
              <span className="absolute -right-px -top-px size-1 bg-accent" />
            </span>
            <span className="text-[13px] font-medium tracking-[.02em] text-paper">
              FRAMES <span className="text-dim">BY</span> FOTEK
            </span>
          </Link>

        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="shell flex min-h-[calc(100svh-72px)] flex-col justify-center py-20 focus:outline-none"
      >
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 border-t border-line pt-4">
            <span className="frame-index">404</span>
            <span className="label">Ta klatka nie istnieje</span>
          </p>

          <p
            aria-hidden="true"
            className="display mt-10 text-[clamp(4rem,16vw,9rem)] leading-[.82] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(245,245,247,.22)" }}
          >
            404
          </p>

          <h1 className="display mt-8 text-[clamp(2rem,5vw,3.5rem)]">
            Nie ma tu takiego kadru
          </h1>

          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted">
            Adres mógł się zmienić albo strona nie trafiła do montażu. Wróć na
            początek — reszta materiału jest na swoim miejscu.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn btn-primary">
              Wróć na stronę
              <ArrowRightIcon className="btn-arrow size-4" />
            </Link>
            <Link href="/#portfolio" className="btn btn-outline">
              Zobacz realizacje
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
