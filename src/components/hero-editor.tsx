"use client";

import { useEffect, useRef, useState } from "react";
import { orbita } from "../lib/content/works";
import { PauseIcon, PlayIcon, SkipBackIcon } from "./icons";

const LAYOUT_SECONDS = 30;
const FPS = 30;
const DEMO_DURATION = 15;
const SEEK_THUMB_HALF_WIDTH = 4;

/** Stała geometria ścieżek: rząd 20px + 4px odstępu, więc kafelki nigdy się nie stykają. */
const ROW_HEIGHT = 20;
const ROW_GAP = 4;
/** Fala unosząca kafelki: pełny obieg 4,8 s; amplituda 2px (min. odstęp między rzędami to 2px). */
const FLOAT_DURATION = 4.8;
/** Słupki waveformu w klipach audio. */
const WAVE_DURATION = 1.8;

function trackHeight(rows: number) {
  return rows * ROW_HEIGHT + (rows - 1) * ROW_GAP;
}

type Tone = "video" | "nest" | "graphic" | "audio";

type ClipSpec = {
  id: string;
  label: string;
  tone: Tone;
  /** Początek / koniec na osi czasu, w sekundach (0–30). */
  start: number;
  end: number;
};

type PositionedClip = ClipSpec & { row: number };
type TrackSpec = { label: string; clips: PositionedClip[]; rows: number };

function layoutTrack(clips: ClipSpec[]): Pick<TrackSpec, "clips" | "rows"> {
  const rowEnds: number[] = [];
  const positioned = [...clips]
    .sort((a, b) => a.start - b.start || a.end - b.end || a.id.localeCompare(b.id))
    .map((clip) => {
      let row = rowEnds.findIndex((end) => end <= clip.start);
      if (row === -1) row = rowEnds.length;
      rowEnds[row] = clip.end;
      return { ...clip, row };
    });
  return { clips: positioned, rows: rowEnds.length };
}

/** Fikcyjne, dekoracyjne nazwy — makieta nie udaje prawdziwej realizacji. */
const NEST_CLIPS: ClipSpec[] = [
  { id: "v3-a", label: "NEST_INTRO", tone: "nest", start: 3.0, end: 8.4 },
  { id: "v3-b", label: "NEST_OUTRO", tone: "nest", start: 22.0, end: 28.2 },
];

const GRAPHIC_CLIPS: ClipSpec[] = [
  { id: "v2-a", label: "TITLE_01.mogrt", tone: "graphic", start: 1.5, end: 7.0 },
  { id: "v2-b", label: "LOGO.mogrt", tone: "graphic", start: 15.6, end: 20.1 },
  { id: "v2-c", label: "CTA_02.mogrt", tone: "graphic", start: 23.4, end: 28.2 },
  { id: "v2-d", label: "TRANS_01.wave", tone: "graphic", start: 9.0, end: 11.0 },
  { id: "v2-e", label: "TRANS_02.wave", tone: "graphic", start: 18.5, end: 20.5 },
];

const VIDEO_CLIPS: ClipSpec[] = [
  { id: "v1-a", label: "A001_C012", tone: "video", start: 0.2, end: 3.8 },
  { id: "v1-b", label: "A001_C013", tone: "video", start: 3.8, end: 8.6 },
  { id: "v1-c", label: "A001_C014", tone: "video", start: 8.6, end: 12.5 },
  { id: "v1-d", label: "B002_C001", tone: "video", start: 15.0, end: 21.0 },
  { id: "v1-e", label: "B002_C002", tone: "video", start: 21.0, end: 25.2 },
  { id: "v1-f", label: "C003_C001", tone: "video", start: 25.2, end: 29.4 },
  { id: "v1-g", label: "D001_C001", tone: "video", start: 0.8, end: 2.5 },
  { id: "v1-h", label: "D001_C002", tone: "video", start: 2.5, end: 5.0 },
  { id: "v1-i", label: "D001_C003", tone: "video", start: 5.0, end: 7.5 },
];

const AUDIO_CLIPS: ClipSpec[] = [
  { id: "a1-a", label: "music_master.wav", tone: "audio", start: 0.2, end: 18.0 },
  { id: "a1-b", label: "room_tone.wav", tone: "audio", start: 19.2, end: 26.4 },
  { id: "a1-c", label: "sfx_bang.wav", tone: "audio", start: 3.0, end: 3.4 },
  { id: "a1-d", label: "sfx_ring.wav", tone: "audio", start: 7.5, end: 8.0 },
  { id: "a1-e", label: "sfx_click.wav", tone: "audio", start: 12.5, end: 12.9 },
];

const TRACKS: TrackSpec[] = [
  { label: "V3", clips: NEST_CLIPS },
  { label: "V2", clips: GRAPHIC_CLIPS },
  { label: "V1", clips: VIDEO_CLIPS },
  { label: "A1", clips: AUDIO_CLIPS },
].map((track) => ({ label: track.label, ...layoutTrack(track.clips) }));

/** Znaczniki (cienkie linie) w sekundach osi czasu. */
const MARKERS = [3.8, 5.0, 7.5, 8.6, 12.5, 15.2, 18.0, 21.0, 25.2];

/** Kolory.tracking (ikony targetowania ścieżek / małe kafelki maskujące). */
const TRACK_TARGETS = [
  { track: "V1", start: 1.0, color: "rgba(148,170,214,0.4)" },
  { track: "V1", start: 4.0, color: "rgba(148,170,214,0.4)" },
  { track: "V1", start: 9.0, color: "rgba(148,170,214,0.4)" },
  { track: "V2", start: 2.0, color: "rgba(167,139,250,0.4)" },
  { track: "V2", start: 6.0, color: "rgba(167,139,250,0.4)" },
  { track: "V2", start: 14.0, color: "rgba(167,139,250,0.4)" },
  { track: "V3", start: 3.5, color: "rgba(129,140,248,0.4)" },
  { track: "V3", start: 10.0, color: "rgba(129,140,248,0.4)" },
  { track: "V3", start: 17.0, color: "rgba(129,140,248,0.4)" },
  { track: "A1", start: 0.5, color: "rgba(196,181,253,0.4)" },
  { track: "A1", start: 6.0, color: "rgba(196,181,253,0.4)" },
  { track: "A1", start: 13.0, color: "rgba(196,181,253,0.4)" },
];

/** Projekt — panel po lewej; kolory kropek odpowiadają kategoriom klipów. */
const PROJECT_ITEMS = [
  { label: "A001_C012", swatch: "bg-[#9aa8c6]" },
  { label: "A001_C013", swatch: "bg-[#9aa8c6]" },
  { label: "NEST_INTRO", swatch: "bg-[#8792de]" },
  { label: "TITLE_01.mogrt", swatch: "bg-[#a692e0]" },
  { label: "LOGO.mogrt", swatch: "bg-[#a692e0]" },
  { label: "music_master.wav", swatch: "bg-[#beb6e8]" },
];

/** Deterministyczne słupki waveformu (stałe — bez losowości przy hydracji). */
const WAVE_BARS = Array.from({ length: 40 }, (_, index) =>
  Math.round(24 + 64 * Math.abs(Math.sin(index * 1.31) * Math.cos(index * 0.47))),
);

/** Kolory kategorii: chłodny błękit (wideo), indygo (nest), fiolet (mogrt). */
const TONE_CLASSES: Record<Exclude<Tone, "audio">, string> = {
  video:
    "border-[rgba(150,166,198,0.38)] bg-[rgba(150,166,198,0.16)] text-[#d0d9eb]",
  nest: "border-[rgba(132,142,226,0.42)] bg-[rgba(104,114,200,0.2)] text-[#d0d5ff]",
  graphic:
    "border-[rgba(166,146,228,0.44)] bg-[rgba(132,108,210,0.2)] text-[#e0d7ff]",
};

const STATIC_FULL = "00:00:00:00";
const STATIC_ACTIVE = "SEKWENCJA_01";

function timecode(frames: number) {
  const frame = frames % FPS;
  const totalSeconds = Math.floor(frames / FPS);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frame)}`;
}

function TimelineClip({ clip, row }: { clip: PositionedClip; row: number }) {
  const tone = clip.tone;
  const left = (clip.start / LAYOUT_SECONDS) * 100;
  const width = ((clip.end - clip.start) / LAYOUT_SECONDS) * 100;
  // Fala: jeden pełny obieg na całą oś czasu (30 s × 0,16 = 4,8 s) + przesunięcie
  // między rzędami, więc kafelki falują od lewej do prawej zamiast drgać w synchronizacji.
  const floatDelay = -(
    ((clip.start / LAYOUT_SECONDS) * FLOAT_DURATION + row * 0.55) %
    FLOAT_DURATION
  ).toFixed(2);

  return (
    <div
      data-clip-start={clip.start}
      data-clip-end={clip.end}
      className="editor-timeline-clip absolute z-[1]"
      style={{
        left: `calc(${left}% + 1px)`,
        width: `calc(${width}% - 2px)`,
        top: `${row * (ROW_HEIGHT + ROW_GAP)}px`,
        height: `${ROW_HEIGHT}px`,
      }}
    >
      {tone === "audio" ? (
        <div
          className="editor-tile flex h-full items-center gap-px overflow-hidden rounded-[4px] border border-line-soft bg-ink px-2"
          style={{ animationDelay: `${floatDelay}s` }}
        >
          {WAVE_BARS.map((height, index) => (
            <span
              key={index}
              className="editor-wave-bar min-w-0 flex-1 bg-[rgba(190,182,238,0.52)]"
              style={{
                height: `${height}%`,
                animationDelay: `${-((index * 0.12 + clip.start * 0.35) % WAVE_DURATION).toFixed(2)}s`,
              }}
            />
          ))}
        </div>
      ) : (
        <div
          className={`editor-tile flex h-full items-center overflow-hidden rounded-[4px] border px-1 ${TONE_CLASSES[tone]}`}
          style={{ animationDelay: `${floatDelay}s` }}
        >
          <span className="editor-clip-label truncate font-mono text-caption leading-none">
            {clip.label}
          </span>
        </div>
      )}
    </div>
  );
}

/** The movie supplies the timeline clock, including while paused or seeking. */
export function HeroEditor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const transport = useRef<{
    toggle: () => void;
    seek: (time: number) => void;
    seekFraction: (progress: number) => void;
    scrub: (value: boolean) => void;
  } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const lane = laneRef.current;
    const playhead = playheadRef.current;
    const video = videoRef.current;
    const slider = seekRef.current;
    if (!root || !lane || !playhead || !video || !slider) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const saveData = connection?.saveData ||
      ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
    const timecodes = root.querySelectorAll<HTMLElement>("[data-tc-full]");
    const clipLabel = root.querySelector<HTMLElement>("[data-active-clip]");
    const clips = Array.from(lane.querySelectorAll<HTMLElement>("[data-clip-start]"), (element) => ({
      element,
      start: Number(element.dataset.clipStart),
      end: Number(element.dataset.clipEnd),
    }));

    let intent: "auto" | "play" | "pause" = "auto";
    let visible = false;
    let scrubbing = false;
    let pendingTime: number | null = null;
    let frame = 0;
    let previousFrame = -1;
    let previousOffset = "";
    let laneWidth = lane.clientWidth;
    const duration = () => Number.isFinite(video.duration) && video.duration > 0
      ? video.duration
      : DEMO_DURATION;

    const paint = () => {
      const current = pendingTime ?? video.currentTime;
      const progress = Math.min(1, current / duration());
      const usableWidth = Math.max(0, laneWidth - 2 * SEEK_THUMB_HALF_WIDTH);
      const offset = (SEEK_THUMB_HALF_WIDTH + progress * usableWidth).toFixed(2);
      if (offset !== previousOffset) {
        playhead.style.transform = `translate3d(${offset}px, 0, 0)`;
        previousOffset = offset;
      }
      const frameNumber = Math.floor(current * FPS);
      if (frameNumber === previousFrame) return;

      previousFrame = frameNumber;
      const label = timecode(frameNumber);
      slider.value = String(Math.min(Number(slider.max), frameNumber / FPS));
      slider.setAttribute("aria-valuetext", (frameNumber / FPS).toFixed(2).replace(".", ",") + " s");
      for (const element of timecodes) element.textContent = label;
      const position = progress * LAYOUT_SECONDS;
      for (const clip of clips) {
        const active = String(position >= clip.start && position < clip.end);
        if (clip.element.dataset.active !== active) clip.element.dataset.active = active;
      }
      if (clipLabel) {
        const active = VIDEO_CLIPS.find((clip) => position >= clip.start && position < clip.end);
        const name = active?.label ?? STATIC_ACTIVE;
        if (clipLabel.textContent !== name) clipLabel.textContent = name;
      }
    };

    const tick = () => {
      paint();
      frame = requestAnimationFrame(tick);
    };
    const stopFrame = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onPlaying = () => {
      setPlaying(true);
      root.dataset.anim = "true";
      root.dataset.paused = "false";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      root.dataset.paused = "true";
      stopFrame();
      paint();
    };

    const loadMedia = () => {
      if (!video.hasAttribute("src")) {
        video.preload = "metadata";
        video.src = orbita.video;
      }
    };
    const sync = () => {
      const permitted = intent === "play" || (intent === "auto" && !motion.matches && !saveData);
      if (!visible || document.hidden || !permitted || scrubbing) {
        video.pause();
        return;
      }
      loadMedia();
      if (video.paused) void video.play().catch(() => {});
    };
    const seek = (time: number) => {
      pendingTime = Math.min(duration(), Math.max(0, time));
      loadMedia();
      if (video.readyState >= 1) {
        video.currentTime = pendingTime;
        pendingTime = null;
      }
      previousFrame = -1;
      paint();
    };
    const onMetadata = () => {
      slider.max = String(duration());
      previousFrame = -1;
      if (pendingTime !== null) seek(pendingTime);
      else paint();
    };
    const onError = () => {
      setUnavailable(true);
      onPause();
    };
    const onMotionChange = () => {
      if (motion.matches) {
        intent = "pause";
        delete root.dataset.anim;
      }
      sync();
    };

    transport.current = {
      toggle: () => {
        intent = video.paused ? "play" : "pause";
        sync();
      },
      seek,
      seekFraction: (progress) => seek(progress * duration()),
      scrub: (value) => {
        scrubbing = value;
        sync();
      },
    };

    const finishScrub = () => {
      if (scrubbing) transport.current?.scrub(false);
    };

    const resize = new ResizeObserver(() => {
      laneWidth = lane.clientWidth;
      paint();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(lane);
    visibility.observe(root);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("waiting", stopFrame);
    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("seeked", paint);
    video.addEventListener("error", onError);
    motion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointerup", finishScrub);
    window.addEventListener("pointercancel", finishScrub);
    paint();

    return () => {
      transport.current = null;
      stopFrame();
      resize.disconnect();
      visibility.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("waiting", stopFrame);
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("seeked", paint);
      video.removeEventListener("error", onError);
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointerup", finishScrub);
      window.removeEventListener("pointercancel", finishScrub);
      video.pause();
    };
  }, []);
  return (
    <figure className="relative">
      <div
        ref={rootRef}
        className="editor-window relative overflow-hidden rounded-2xl border border-line bg-ink-2"
      >
        {/* Pasek projektu + obszary robocze */}
        <div aria-hidden="true" className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid size-6 shrink-0 place-items-center rounded-[4px] border border-[rgba(167,139,250,0.32)] bg-[rgba(167,139,250,0.16)] font-mono text-caption font-medium leading-none text-accent">
              Pr
            </span>
            <span className="truncate font-mono text-caption text-paper">
              ORBITA.prproj
            </span>
          </div>

          <div className="editor-tabs shrink-0 font-mono text-caption leading-none">
            {["Import", "Edit", "Color", "Effects", "Graphics"].map((tab) => (
              <span
                key={tab}
                className={
                  tab === "Edit"
                    ? "rounded-[4px] bg-surface px-1 py-1 text-paper"
                    : "px-1.5 py-1 text-dim"
                }
              >
                {tab}
              </span>
            ))}
          </div>

          <span className="shrink-0 font-mono text-caption text-dim tabular-nums">
            {FPS} fps
          </span>
        </div>

        <div aria-hidden="true" className="p-3 sm:p-4">
          <div className="flex gap-4">
            {/* Panel Project (szersze okno) */}
            <aside className="editor-project w-32 shrink-0 flex-col border-r border-line pr-4">
              <p className="flex items-center justify-between font-mono text-caption leading-none text-muted">
                Project
                <span className="text-dim">07</span>
              </p>
              <ul className="mt-2 space-y-0.5 font-mono text-caption leading-none">
                <li className="-mx-1 flex items-center gap-1 rounded-[4px] bg-surface px-1 py-1 text-paper">
                  <span className="size-1 shrink-0 rounded-[1px] bg-accent" />
                  <span className="truncate">SEKWENCJA_01</span>
                </li>
                {PROJECT_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-1 py-1 pl-1 text-muted"
                  >
                    <span
                      className={`size-1 shrink-0 rounded-[1px] ${item.swatch}`}
                    />
                    <span className="truncate">{item.label}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Program monitor — tu leci materiał (ORBITA, fioletowy wariant) */}
            <div className="min-w-0 flex-1">
              <div className="relative aspect-video overflow-hidden rounded-[4px] bg-ink ring-1 ring-line-soft">
                <video
                  ref={videoRef}
                  poster={orbita.thumbnail}
                  muted
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  aria-hidden="true"
                  disablePictureInPicture
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-[linear-gradient(to_bottom,rgba(5,5,7,0.78),transparent)]"
                />

                <span className="absolute left-3 top-3 z-10 h-2 w-2 border-l border-t border-white/35" />
                <span className="absolute right-3 top-3 z-10 h-2 w-2 border-r border-t border-white/35" />
                <span className="absolute bottom-3 left-3 z-10 h-2 w-2 border-b border-l border-white/35" />
                <span className="absolute bottom-3 right-3 z-10 h-2 w-2 border-b border-r border-white/35" />

                <div className="absolute inset-x-7 top-3 z-10 flex items-center justify-between gap-4 font-mono text-caption leading-none">
                  <span className="flex min-w-0 items-center gap-1 text-muted">
                    <span className="shrink-0">Program</span>
                    <span className="shrink-0 text-dim">/</span>
                    <span
                      data-active-clip
                      className="truncate text-paper/80"
                    >
                      {STATIC_ACTIVE}
                    </span>
                  </span>
                  <span
                    data-tc-full
                    className="shrink-0 text-muted tabular-nums"
                  >
                    {STATIC_FULL}
                  </span>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Pasek transportu */}
        <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2 sm:gap-4 sm:px-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => transport.current?.seek(0)}
              disabled={unavailable}
              aria-label="Przejdź do początku filmu"
              title="Do początku"
              className="btn btn-outline btn-sm size-11 px-0 sm:size-10"
            >
              <SkipBackIcon className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => transport.current?.toggle()}
              disabled={unavailable}
              className="btn btn-outline btn-sm min-h-11 sm:min-h-0"
            >
              {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
              {playing ? "Wstrzymaj" : "Odtwórz"}
            </button>
          </div>
          <span className="font-mono text-caption text-muted">
            <span data-tc-full className="tabular-nums">
              {STATIC_FULL}
            </span>
          </span>
        </div>

        {/* Oś czasu */}
        <div className="border-t border-line px-4 pb-4 pt-3">
          <div className="flex gap-2">
            <div aria-hidden="true" className="flex w-5 shrink-0 flex-col font-mono text-caption leading-none text-dim tabular-nums">
              <span className="h-16 sm:h-12" />
              <div className="mt-1 space-y-1">
                {TRACKS.map((track) => (
                  <span
                    key={track.label}
                    className="flex items-center"
                    style={{ height: `${trackHeight(track.rows)}px` }}
                  >
                    {track.label}
                  </span>
                ))}
              </div>
            </div>

            <div ref={laneRef} className="relative min-w-0 flex-1">
              <div className="relative z-40 h-16 sm:h-12">
                <div aria-hidden="true" className="editor-ruler flex h-4 justify-between font-mono text-caption leading-none text-dim tabular-nums">
                  <span>00:00</span>
                  <span>00:05</span>
                  <span>00:10</span>
                  <span>00:15</span>
                </div>
                <input
                  ref={seekRef}
                  type="range"
                  aria-label="Pozycja na osi czasu"
                  min={0}
                  max={DEMO_DURATION}
                  step={1 / FPS}
                  defaultValue={0}
                  disabled={unavailable}
                  className="editor-seek block h-12 w-full sm:h-8"
                  onChange={(event) => transport.current?.seek(event.currentTarget.valueAsNumber)}
                  onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    transport.current?.scrub(true);
                  }}
                  onPointerUp={() => transport.current?.scrub(false)}
                  onPointerCancel={() => transport.current?.scrub(false)}
                  onBlur={() => transport.current?.scrub(false)}
                />
              </div>

              <div
                aria-hidden="true"
                className="mt-1 cursor-crosshair space-y-1"
                onClick={(event) => {
                  if (unavailable || event.detail === 0) return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const usableWidth = bounds.width - 2 * SEEK_THUMB_HALF_WIDTH;
                  if (usableWidth > 0) {
                    const relativeX = event.clientX - bounds.left - SEEK_THUMB_HALF_WIDTH;
                    transport.current?.seekFraction(relativeX / usableWidth);
                  }
                }}
              >
                {TRACKS.map((track) => (
                  <div
                    key={track.label}
                    className={`editor-track relative${track.rows > 1 ? " editor-track--stacked" : ""}`}
                    style={{ height: `${trackHeight(track.rows)}px` }}
                  >
                    {track.clips.map((clip) => (
                      <TimelineClip key={clip.id} clip={clip} row={clip.row} />
                    ))}
                    {/* Track target / mask icons */}
                    {TRACK_TARGETS.filter((t) => t.track === track.label).map((t) => (
                      <div
                        key={t.start}
                        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-px sm:block"
                        style={{
                          left: `${(t.start / LAYOUT_SECONDS) * 100}%`,
                          borderLeft: `2px solid ${t.color}`,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {MARKERS.map((seconds) => (
                <div
                  key={seconds}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-12 z-0 hidden h-0 w-0 sm:block"
                  style={{
                    left: `${(seconds / LAYOUT_SECONDS) * 100}%`,
                  }}
                >
                  <span className="absolute left-0 top-0 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e2aaee]" />
                </div>
              ))}

              <div
                ref={playheadRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 top-16 z-30 w-px bg-accent sm:top-12"
              />
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 font-mono text-caption text-dim">
        {unavailable ? "Nie udało się odtworzyć podglądu ORBITA." : "ORBITA — interaktywne demo montażu"}
      </figcaption>
    </figure>
  );
}
