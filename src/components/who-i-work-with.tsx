import { audiences } from "../lib/content/audiences";
import { audiencesCopy } from "../lib/content/hero";
import { cn, revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Cztery grupy odbiorców w naprzemiennej, asymetrycznej siatce:
 * szeroki panel, wąski, wąski, szeroki — zamiast czterech równych kart.
 */
const spans = [
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
];

export function WhoIWorkWith() {
  return (
    <section id="dla-kogo" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="05"
          label={audiencesCopy.label}
          title={audiencesCopy.title}
          description={audiencesCopy.description}
        />

        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {audiences.map((audience, index) => (
            <li
              key={audience.id}
              className={cn(
                "flex flex-col border-t border-line pt-6",
                spans[index % spans.length],
              )}
              data-reveal
              style={revealDelay(Math.min(index, 5) * 60)}
            >
              <span className="font-mono text-xs text-dim tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 text-xl font-medium text-paper sm:text-2xl">
                {audience.title}
              </h3>

              <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-muted">
                {audience.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
