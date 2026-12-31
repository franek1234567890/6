import { servicesCopy } from "../lib/content/hero";
import { services } from "../lib/content/services";
import { revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { ServiceIcon } from "./service-icon";
import { SectionHeading } from "./section-heading";

/**
 * Usługi jako redakcyjna lista wierszy (nie sześć identycznych kart):
 * numer, nazwa, opis i znak po prawej. Bez animowanych wiggli — wiersz
 * delikatnie rozjaśnia tło, ikona zmienia tylko kolor.
 */
export function Services() {
  return (
    <section id="uslugi" className="section border-t border-line bg-ink-2">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              label={servicesCopy.label}
              title={servicesCopy.title}
              description={servicesCopy.description}
              meta="06 usług"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul>
            {services.map((service, index) => (
              <li
                key={service.id}
                className="group border-t border-line last:border-b"
                data-reveal
                style={revealDelay(Math.min(index, 5) * 60)}
              >
                <div className="hover-row -mx-4 grid grid-cols-[1fr_auto] items-start gap-4 rounded-lg px-4 py-6 sm:grid-cols-[2.5rem_1fr_auto]">
                  <span className="hidden pt-1 font-mono text-caption text-dim tabular-nums sm:block">
                    {service.index}
                  </span>

                  <div>
                    <h3 className="flex items-baseline gap-4 text-copy font-medium text-paper sm:text-lead">
                      <span className="font-mono text-caption text-dim tabular-nums sm:hidden">
                        {service.index}
                      </span>
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-copy text-muted">
                      {service.description}
                    </p>
                    <a
                      href="#kontakt-form"
                      data-inquiry={service.id}
                      aria-label={`Zapytaj o usługę: ${service.title}`}
                      className="link-line mt-4 inline-flex items-center gap-2 text-caption text-paper"
                    >
                      Zapytaj o usługę
                      <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
                    </a>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors duration-150 ease-brand group-hover:border-line-strong group-hover:text-paper group-focus-within:border-line-strong group-focus-within:text-paper"
                  >
                    <ServiceIcon name={service.icon} className="size-4" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
