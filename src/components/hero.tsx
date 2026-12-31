import { hero } from "../lib/content/hero";
import { ArrowRightIcon } from "./icons";
import { HeroEditor } from "./hero-editor";

export function Hero() {
  return (
    <section id="start" className="relative pt-[72px]">
      <div className="shell flex flex-col justify-center pb-10 pt-8 sm:min-h-[calc(100svh-72px)] sm:py-14 lg:py-20">
        {/* Dwie kolumny dopiero od `xl`: przy 1024–1279 edytor miał 386 px
            szerokości i gubił panele (container queries), więc hero zostaje
            ułożone jedno pod drugim, a workspace zajmuje całą szerokość. */}
        <div className="grid items-center gap-8 sm:gap-12 xl:grid-cols-[minmax(0,664px)_minmax(0,1fr)] xl:gap-8">
          <div className="min-w-0">
            <p
              className="hero-fade label flex items-center gap-2"
            >
              <span aria-hidden="true" className="size-1 shrink-0 bg-accent" />
              {hero.eyebrow}
            </p>

            <h1 className="display mt-4 type-hero sm:mt-6">
              {hero.lines.map((line, lineIndex) => (
                <span className="hero-clip" key={lineIndex}>
                  <span
                    className="hero-rise"
                    style={{ animationDelay: `${lineIndex * 55}ms` }}
                  >
                    {line.map((part) => (
                      <span
                        key={part.text}
                        className={part.accent ? "text-accent" : undefined}
                      >
                        {part.text}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-4 max-w-[54ch] text-copy text-muted sm:mt-8"
              style={{ animationDelay: "90ms" }}
            >
              {hero.lead}
            </p>

            <div
              className="hero-fade mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:gap-4"
              style={{ animationDelay: "135ms" }}
            >
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
                <ArrowRightIcon className="btn-arrow size-4" />
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-outline">
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div
            className="hero-workspace min-w-0 xl:-mr-8"
            style={{ animationDelay: "55ms" }}
          >
            <HeroEditor />
          </div>
        </div>
      </div>
    </section>
  );
}
