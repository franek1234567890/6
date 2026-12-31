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

        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-6">
          {tools.map((tool, index) => (
            <li
              key={tool.id}
              data-reveal
              data-tilt
              style={revealDelay(Math.min(index, 5) * 60)}
            >
              <div className="tool-surface flex h-full flex-col gap-6 rounded-2xl border border-line bg-ink-2 p-6 sm:p-8">
                <div className="grid grid-cols-[auto_1fr] items-center gap-4 sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="tool-mark min-w-14 font-mono text-heading font-medium leading-none text-accent sm:min-w-20 sm:text-[2.5rem]"
                  >
                    {tool.short}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lead font-medium text-paper">{tool.name}</h3>
                    <p className="mt-1 font-mono text-caption text-muted">{tool.role}</p>
                  </div>
                </div>
                <p className="max-w-[44ch] border-t border-line pt-4 text-copy text-muted">
                  {tool.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
