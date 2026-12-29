import { toolsCopy } from "../lib/content/hero";
import { tools } from "../lib/content/tools";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Dwa narzędzia, w których powstaje materiał. Zamiast logotypów — duże
 * znaki typograficzne (Pr / Ae) w jedynym akcencie strony.
 */
export function Tools() {
  return (
    <section id="narzedzia" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="07"
          label={toolsCopy.label}
          title={toolsCopy.title}
          description={toolsCopy.description}
          meta="02 programy"
        />

        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
          {tools.map((tool, index) => (
            <li
              key={tool.id}
              data-reveal
              data-tilt
              style={revealDelay(Math.min(index, 5) * 60)}
            >
              <div className="tool-surface flex h-full flex-col gap-8 rounded-[14px] border border-line bg-ink-2 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="tool-mark font-mono text-[clamp(4.25rem,9vw,7rem)] font-medium leading-[.8] tracking-[-.04em] text-accent"
                  >
                    {tool.short}
                  </span>
                </div>

                <div className="min-w-0 lg:max-w-[24rem]">
                  <div className="flex items-center justify-between gap-4">
                    <p className="label text-dim">Adobe</p>
                    <span className="frame-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-medium text-paper sm:text-2xl">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {tool.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {tool.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
