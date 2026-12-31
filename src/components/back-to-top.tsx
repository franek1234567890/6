"use client";

import { useEffect, useState } from "react";
import { scrollToTop as smoothScrollToTop } from "../lib/scroll";
import { ArrowUpIcon } from "./icons";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={smoothScrollToTop}
      aria-label="Powrót na górę strony"
      tabIndex={visible ? 0 : -1}
      className="back-to-top fixed bottom-5 right-5 z-40 grid size-10 place-items-center rounded-lg border border-line bg-ink-2 text-paper transition-[opacity,border-color,background-color] duration-150 ease-brand hover:border-line-strong hover:bg-surface sm:bottom-6 sm:right-6"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <ArrowUpIcon className="btn-arrow btn-arrow-top size-4" />
    </button>
  );
}
