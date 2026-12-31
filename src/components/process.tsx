"use client";

import { useEffect, useRef } from "react";
import { processCopy } from "../lib/content/hero";
import { processSteps } from "../lib/content/process";
import { subscribeScrollEffect } from "../lib/scroll-fx";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Proces współpracy jako oś czasu: pozioma na desktopie, pionowa na mobile.
 * Fioletowa linia „głowicy” wypełnia się w rytm przewijania sekcji
 * (przez CSS custom property `--progress`, bez przerysowań Reacta).
 */
export function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = timelineRef.current;
    if (!list) return;

    return subscribeScrollEffect(({ viewport }) => {
      const rect = list.getBoundingClientRect();
      const anchor = viewport * 0.72;
      const progress = Math.min(
        Math.max((anchor - rect.top) / Math.max(rect.height, 1), 0),
        1,
      );

      list.style.setProperty("--progress", progress.toFixed(4));
    });
  }, []);

  return (
    <section id="proces" className="section border-t border-line bg-ink-2">
      <div className="shell">
        <SectionHeading
          index="06"
          label={processCopy.label}
          title={processCopy.title}
          description={processCopy.description}
          meta="05 kroków"
        />

        <div ref={timelineRef} className="relative mt-12 sm:mt-16">
          {/* Pozioma oś — desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[5px] right-[calc((100%-6rem)/5-5px)] top-[5px] hidden h-px bg-line lg:block"
          >
            <div className="process-fill-h h-px w-full bg-accent" />
          </div>

          {/* Pionowa oś — mobile/tablet */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-line lg:hidden"
          >
            <div className="process-fill-v h-full w-px bg-accent" />
          </div>

          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <li
                key={step.step}
                className="relative pl-9 lg:min-w-0 lg:pl-0 lg:pt-8"
                data-reveal
                style={revealDelay(Math.min(index, 5) * 60)}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[3px] grid size-[11px] place-items-center rounded-full border border-accent bg-ink lg:top-0"
                >
                  <span className="size-[3px] rounded-full bg-accent" />
                </span>

                <p className="font-mono text-caption text-dim tabular-nums">
                  {step.step}
                </p>
                <h3 className="mt-2 text-lead font-medium text-paper lg:text-copy xl:text-lead">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[32ch] text-copy text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
