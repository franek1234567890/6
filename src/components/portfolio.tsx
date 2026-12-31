"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { worksCopy } from "../lib/content/hero";
import {
  workCategories,
  works,
  type Work,
  type WorkCategory,
} from "../lib/content/works";
import { setScrollLocked } from "../lib/scroll";
import { cn, revealDelay } from "../lib/utils";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  PlayIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

const ALL = "Wszystkie" as const;
type Filter = typeof ALL | WorkCategory;
type Direction = -1 | 1;
type Selection = { work: Work; direction: Direction | 0 };

/** Pliki wideo odtwarzamy natywnie, resztę (YouTube/Vimeo) przez iframe. */
function isVideoFile(src: string) {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);
}

function projectsCount(count: number) {
  const ten = count % 10;
  const hundred = count % 100;

  if (count === 1) return "1 projekt";
  if (ten >= 2 && ten <= 4 && !(hundred >= 12 && hundred <= 14)) {
    return `${count} projekty`;
  }
  return `${count} projektów`;
}

function availableFilters(): Filter[] {
  const used = workCategories.filter((category) =>
    works.some((work) => work.category === category),
  );
  return [ALL, ...used];
}

function WorkCard({
  work,
  index,
  solo,
  onOpen,
}: {
  work: Work;
  index: number;
  solo: boolean;
  onOpen: (work: Work, trigger: HTMLButtonElement) => void;
}) {
  const featured = Boolean(work.featured);

  return (
    <li
      className={cn(solo ? "col-span-full" : featured ? "sm:col-span-2" : "sm:col-span-1")}
      data-reveal={solo ? "mask" : ""}
      style={revealDelay(Math.min(index, 5) * 60)}
    >
      <article className={cn(solo && "grid items-center gap-6 lg:grid-cols-[2fr_1fr] lg:gap-12")}>
        <button
          type="button"
          onClick={(event) => onOpen(work, event.currentTarget)}
          aria-label={`Otwórz projekt: ${work.title}`}
          aria-haspopup="dialog"
          data-tilt
          className={cn(
            "work-card group relative isolate block w-full overflow-hidden rounded-lg border border-line bg-ink-2 text-left transition-colors duration-200 hover:border-line-strong",
            featured ? "aspect-[16/10]" : "aspect-[4/5]",
          )}
        >
          <Image
            src={work.thumbnail}
            alt={`Miniatura projektu: ${work.title}`}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 66vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="work-thumbnail object-cover"
          />

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-[4px] bg-ink/85 px-2 py-1 font-mono text-caption text-paper transition-colors duration-150 ease-brand group-hover:bg-paper group-hover:text-ink group-focus-visible:bg-paper group-focus-visible:text-ink"
          >
            <PlayIcon className="size-3" />
            {work.video ? "Odtwórz" : "Zobacz"}
          </span>

          {!solo ? (
            <>
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                <span className="min-w-0">
                  <span className="block font-mono text-caption text-muted">{work.category}</span>
                  <span className="mt-2 block truncate text-copy font-medium text-paper sm:text-lead">
                    {work.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-ink/70 text-paper transition-colors duration-200 group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
                >
                  <ArrowUpRightIcon className="size-4" />
                </span>
              </span>
            </>
          ) : null}
        </button>
        {solo ? (
          <div className="max-w-[40ch]">
            <p className="label">{work.category}</p>
            <h3 className="display type-feature mt-2">{work.title}</h3>
            {work.description ? (
              <p className="mt-4 text-copy text-muted">{work.description}</p>
            ) : null}
          </div>
        ) : null}
      </article>
    </li>
  );
}

function WorkDialog({
  selection,
  position,
  total,
  onStep,
  onClose,
}: {
  selection: Selection | null;
  position: number;
  total: number;
  onStep: (direction: Direction) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const work = selection?.work;
  const isSelected = Boolean(selection);

  useEffect(() => {
    return () => {
      if (locked.current) {
        setScrollLocked(false);
        locked.current = false;
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isSelected && !dialog.open) {
      dialog.showModal();
      setScrollLocked(true);
      locked.current = true;
    }
  }, [isSelected]);

  const handleClose = () => {
    if (!locked.current || dialogRef.current?.open) return;
    locked.current = false;
    setScrollLocked(false);
    onClose();
  };

  const dismiss = () => {
    dialogRef.current?.close();
    handleClose();
  };

  const step = (direction: Direction) => {
    if (contentRef.current?.contains(document.activeElement)) {
      closeButtonRef.current?.focus({ preventScroll: true });
    }
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
    onStep(direction);
  };

  return (
    <dialog
      ref={dialogRef}
      className={cn("dialog", total > 1 && "project-gallery")}
      aria-label={work ? `Projekt: ${work.title}` : "Projekt"}
      onClose={handleClose}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onKeyDown={(event) => {
        if (total < 2 || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        if (event.target instanceof Element && event.target.closest("video, iframe")) return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dismiss();
      }}
    >
      {selection && work ? (
        <div className="flex flex-col">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-2 px-6 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-caption text-muted">{work.category}</p>
              <h3 className="mt-1 text-copy font-medium text-paper sm:text-lead">
                {work.title}
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismiss}
              aria-label="Zamknij podgląd projektu"
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-line text-paper transition-colors duration-200 hover:border-line-strong hover:bg-surface sm:size-10"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          {total > 1 ? (
            <div
              role="group"
              aria-label="Nawigacja po projektach"
              className="flex items-center justify-between gap-4 border-t border-line px-6 py-3 sm:px-6"
            >
              <button
                type="button"
                aria-label="Poprzedni projekt"
                aria-keyshortcuts="ArrowLeft"
                className="btn btn-outline btn-sm"
                onClick={() => step(-1)}
              >
                <ArrowRightIcon className="size-4 rotate-180" />
                <span className="hidden sm:inline">Poprzedni</span>
              </button>
              <p role="status" className="font-mono text-caption tabular-nums text-muted">
                <span className="sr-only">{work.title}. Projekt {position} z {total}</span>
                <span aria-hidden="true">{position} / {total}</span>
              </p>
              <button
                type="button"
                aria-label="Następny projekt"
                aria-keyshortcuts="ArrowRight"
                className="btn btn-outline btn-sm"
                onClick={() => step(1)}
              >
                <span className="hidden sm:inline">Następny</span>
                <ArrowRightIcon className="btn-arrow size-4" />
              </button>
            </div>
          ) : null}

          <div ref={contentRef} className="overflow-hidden">
            <ProjectContent
              key={work.id}
              work={work}
              direction={selection.direction}
              onSwipe={total > 1 ? step : undefined}
            />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function ProjectContent({
  work,
  direction,
  onSwipe,
}: {
  work: Work;
  direction: Selection["direction"];
  onSwipe?: (direction: Direction) => void;
}) {
  const [videoFailed, setVideoFailed] = useState(false);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);

  return (
    <div
      data-direction={direction}
      className="project-content grid lg:grid-cols-[1.35fr_.65fr]"
    >
      <div className="flex items-center justify-center bg-black">
        {videoFailed ? (
          <p role="status" className="grid aspect-video w-full place-items-center p-6 text-center text-copy text-muted">
            Nie udało się odtworzyć filmu. Zamknij podgląd i spróbuj ponownie.
          </p>
        ) : work.video ? (
          isVideoFile(work.video) ? (
            <video
              src={work.video}
              poster={work.thumbnail}
              controls
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className="max-h-[62dvh] w-full object-contain"
            >
              Twoja przeglądarka nie obsługuje odtwarzania wideo.
            </video>
          ) : (
            <iframe
              src={work.video}
              title={`Film: ${work.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="aspect-video max-h-[62dvh] w-full border-0"
            />
          )
        ) : (
          <div
            className={cn(
              "relative aspect-[16/10] w-full",
              onSwipe && "touch-pan-y touch-pinch-zoom",
            )}
            onPointerDown={(event) => {
              if (!onSwipe || event.pointerType !== "touch") return;
              touchStart.current = event.isPrimary
                ? { id: event.pointerId, x: event.clientX, y: event.clientY }
                : null;
            }}
            onPointerCancel={() => {
              touchStart.current = null;
            }}
            onPointerUp={(event) => {
              const start = touchStart.current;
              if (!start || event.pointerId !== start.id) return;
              touchStart.current = null;
              const dx = event.clientX - start.x;
              const dy = event.clientY - start.y;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                onSwipe?.(dx < 0 ? 1 : -1);
              }
            }}
          >
            <Image
              src={work.thumbnail}
              alt={`Miniatura projektu: ${work.title}`}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-contain"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6 border-t border-line p-5 sm:p-6 lg:border-l lg:border-t-0">
        {work.description ? (
          <p className="text-copy text-muted">{work.description}</p>
        ) : null}

        <dl className="grid grid-cols-2 gap-4 border-t border-line pt-6">
          <div>
            <dt className="label text-dim">Kategoria</dt>
            <dd className="mt-1 text-copy text-paper">{work.category}</dd>
          </div>
          <div>
            <dt className="label text-dim">Format</dt>
            <dd className="mt-1 text-copy text-paper">
              {work.video ? "Wideo" : "Realizacja"}
            </dd>
          </div>
        </dl>

        {work.externalUrl ? (
          <a
            href={work.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm mt-auto w-fit"
          >
            Zobacz publikację
            <ExternalLinkIcon className="size-4" />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function EmptyPortfolio() {
  return (
    <div
      className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-ink-2 p-6 sm:mt-14 sm:p-8"
      data-reveal
    >
      <div className="max-w-[48ch]">
        <h3 className="text-lead font-medium text-paper">{worksCopy.emptyTitle}</h3>
        <p className="mt-2 text-copy text-muted">{worksCopy.emptyText}</p>
      </div>
      <a href="#kontakt" className="btn btn-outline">
        {worksCopy.emptyCta}
        <ArrowRightIcon className="btn-arrow size-4" />
      </a>
    </div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>(ALL);
  const [selection, setSelection] = useState<Selection | null>(null);
  const opener = useRef<HTMLButtonElement>(null);

  const filters = useMemo(() => availableFilters(), []);
  const visible = useMemo(
    () => (filter === ALL ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  const hasWorks = works.length > 0;
  const selectedIndex = selection ? visible.indexOf(selection.work) : -1;

  const openWork = (work: Work, button: HTMLButtonElement) => {
    opener.current = button;
    setSelection({ work, direction: 0 });
  };

  const step = (direction: Direction) => {
    setSelection((current) => {
      if (!current || visible.length < 2) return current;
      const currentIndex = visible.indexOf(current.work);
      if (currentIndex < 0) return current;
      const next = (currentIndex + direction + visible.length) % visible.length;
      return { work: visible[next], direction };
    });
  };

  const closeWork = () => {
    setSelection(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  };

  return (
    <section id="portfolio" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="02"
          label={worksCopy.label}
          title={worksCopy.title}
          description={hasWorks ? worksCopy.description : undefined}
          meta={works.length > 1 ? projectsCount(works.length) : undefined}
        />

        {hasWorks ? (
          <>
            {filters.length > 2 ? (
              <div
                className="mt-10 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filtruj projekty według kategorii"
                data-reveal="fade"
              >
                {filters.map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(item)}
                      className={cn(
                        "h-10 rounded-lg border px-4 text-copy transition-colors duration-200",
                        active
                          ? "border-paper bg-paper text-ink"
                          : "border-line text-muted hover:border-line-strong hover:text-paper",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}
                <span className="ml-auto hidden font-mono text-caption text-dim tabular-nums sm:inline">
                  {String(visible.length).padStart(2, "0")} /{" "}
                  {String(works.length).padStart(2, "0")}
                </span>
              </div>
            ) : null}

            <ul
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              aria-live="polite"
            >
              {visible.map((work, index) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  index={index}
                  solo={works.length === 1}
                  onOpen={openWork}
                />
              ))}
            </ul>

            {visible.length === 0 ? (
              <p className="mt-10 rounded-lg border border-dashed border-line p-8 text-center text-copy text-muted">
                Brak realizacji w tej kategorii. Wybierz inny filtr.
              </p>
            ) : null}

            <WorkDialog
              selection={selection}
              position={selectedIndex + 1}
              total={visible.length}
              onStep={step}
              onClose={closeWork}
            />
          </>
        ) : (
          <EmptyPortfolio />
        )}
      </div>
    </section>
  );
}
