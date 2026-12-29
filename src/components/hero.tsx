import { hero } from "../lib/content/hero";
import { ArrowDownIcon, ArrowRightIcon } from "./icons";
import { HeroEditor } from "./hero-editor";

export function Hero() {
  return (
    <section id="start" className="relative pt-[72px]">
      <div className="shell flex min-h-[calc(100svh-72px)] flex-col justify-center py-14 lg:py-20">
        {/* Dwie kolumny dopiero od `xl`: przy 1024–1279 edytor miał 386 px
            szerokości i gubił panele (container queries), więc hero zostaje
            ułożone jedno pod drugim, a workspace zajmuje całą szerokość. */}
        <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,660px)_minmax(0,1fr)] xl:gap-8">
          <div className="min-w-0">
            <p
              className="hero-fade label flex items-center gap-2"
            >
              <span aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
              {hero.eyebrow}
            </p>

            <h1 className="display mt-6 text-[clamp(2.1rem,10vw,5.5rem)]">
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
              className="hero-fade mt-7 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "90ms" }}
            >
              {hero.lead}
            </p>

            <div
              className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row"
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

        <div
          className="hero-fade mt-14 border-t border-line pt-5 sm:mt-16"
          style={{ animationDelay: "175ms" }}
        >
          <div className="flex flex-wrap items-start justify-between gap-6">
            <dl className="grid flex-1 grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
              {hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label text-dim">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm text-paper">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#portfolio"
              className="group hidden items-center gap-2.5 self-center text-sm text-muted transition-colors hover:text-paper sm:flex"
            >
              Przewiń
              <ArrowDownIcon className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
