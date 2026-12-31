"use client";

import { useState } from "react";
import { faq } from "../lib/content/faq";
import { faqCopy } from "../lib/content/hero";
import { cn, revealDelay } from "../lib/utils";
import { ArrowUpRightIcon, PlusIcon } from "./icons";
import { SectionHeading } from "./section-heading";

/**
 * Akordeon FAQ: jeden otwarty panel naraz, płynne rozwijanie na
 * `grid-template-rows`, pełna obsługa klawiatury (natywne <button>).
 */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section border-t border-line bg-ink-2">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="08"
              label={faqCopy.label}
              title={faqCopy.title}
              description={faqCopy.description}
            />

            <div
              className="mt-10 rounded-2xl border border-line bg-ink p-6 sm:p-8"
              data-reveal
              style={revealDelay(180)}
            >
              <p className="text-copy font-medium text-paper">
                {faqCopy.asideTitle}
              </p>
              <p className="mt-2 text-copy text-muted">
                {faqCopy.asideText}
              </p>
              <a href="#kontakt" className="btn btn-outline btn-sm mt-6">
                {faqCopy.asideCta}
                <ArrowUpRightIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-b border-line">
            {faq.map((item, index) => {
              const open = openIndex === index;
              const questionId = `faq-question-${index}`;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={item.question}
                  className="border-t border-line first:border-t-0"
                  data-reveal
                  style={revealDelay(Math.min(index, 5) * 40)}
                >
                  <h3>
                    <button
                      type="button"
                      id={questionId}
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenIndex((current) => (current === index ? null : index))
                      }
                      className="hover-row group flex w-full items-start justify-between gap-6 rounded-lg py-6 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="w-10 shrink-0 font-mono text-caption text-dim tabular-nums transition-colors duration-200 group-hover:text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-copy font-medium transition-colors duration-200",
                            open
                              ? "text-paper"
                              : "text-paper/85 group-hover:text-paper",
                          )}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "faq-sign mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border border-line",
                          open
                            ? "border-line-strong text-paper"
                            : "text-muted group-hover:border-line-strong group-hover:text-paper group-focus-visible:border-line-strong group-focus-visible:text-paper",
                        )}
                      >
                        <PlusIcon className="size-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className="faq-panel"
                    data-open={open}
                    inert={!open}
                  >
                    <div>
                      <p className="max-w-[60ch] pb-6 pl-14 pr-10 text-copy text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
