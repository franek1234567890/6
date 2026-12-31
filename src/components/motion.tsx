"use client";

import { useEffect, useRef } from "react";

const REVEAL_DURATION = 480;
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function readDelay(styles: CSSStyleDeclaration) {
  const value = Number.parseFloat(styles.getPropertyValue("--reveal-delay"));
  return Number.isFinite(value) ? value : 0;
}

/**
 * Animacje wejścia oparte o Web Animations API.
 *
 * Stan animacji trzymamy w WAAPI, poza atrybutami hydratującego się DOM.
 */
function animateReveal(element: HTMLElement, pending: boolean, compact: boolean) {
  const variant = element.dataset.reveal;
  const opacity = pending && !compact ? 0.2 : 0.55;
  const from: Keyframe = { opacity };
  const to: Keyframe = { opacity: 1 };
  if (!compact && (variant === "mask" || variant === "title") && CSS.supports("clip-path", "inset(5% 0)")) {
    from.clipPath = variant === "title" ? "inset(0 0 22% 0)" : "inset(0 0 8% 0)";
    to.clipPath = "inset(0)";
    if (variant === "title") {
      from.transform = "translateY(8px)";
      to.transform = "none";
    }
  } else if (variant !== "fade") {
    from.transform = compact ? "translateY(6px)" : "translateY(14px)";
    to.transform = "none";
  }

  return element.animate([from, to], {
    duration: compact ? 300 : REVEAL_DURATION,
    delay: pending ? readDelay(window.getComputedStyle(element)) * (compact ? 0.5 : 1) : 0,
    easing: REVEAL_EASING,
    fill: "both",
  });
}

/**
 * Jeden obserwator dla wszystkich elementów [data-reveal].
 * Dzięki temu scroll reveal jest tani nawet przy kilkudziesięciu elementach.
 */
export function MotionProvider() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 39.99rem)");
    const pending = new Set<HTMLElement>();
    const active = new Map<HTMLElement, Animation>();
    const seen = new WeakSet<HTMLElement>();

    const show = (element: HTMLElement) => {
      pending.delete(element);
      observer.unobserve(element);
      active.get(element)?.cancel();
      active.delete(element);
    };

    const reveal = (element: HTMLElement) => {
      if (reduced.matches || element.contains(document.activeElement)) {
        show(element);
        return;
      }

      const animation = animateReveal(element, pending.has(element), compact.matches);
      pending.delete(element);
      observer.unobserve(element);
      active.set(element, animation);
      animation.finished.then(() => show(element), () => {});
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement && pending.has(entry.target)) {
            reveal(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 32px 0px" },
    );

    const register = (scopes: ParentNode[], animateVisible: boolean) => {
      const viewport = window.innerHeight;
      const targets: { element: HTMLElement; below: boolean }[] = [];

      for (const scope of scopes) {
        const elements = [...scope.querySelectorAll<HTMLElement>("[data-reveal]")];
        if (scope instanceof HTMLElement && scope.hasAttribute("data-reveal")) {
          elements.unshift(scope);
        }
        for (const element of elements) {
          if (seen.has(element) || !element.isConnected) continue;
          seen.add(element);
          if (!reduced.matches) {
            targets.push({ element, below: element.getBoundingClientRect().top > viewport });
          }
        }
      }

      for (const { element, below } of targets) {
        if (below) {
          pending.add(element);
          observer.observe(element);
        } else if (animateVisible) {
          reveal(element);
        }
      }
    };

    register([document], false);
    const mutations = new MutationObserver((records) => {
      if (records.some((record) => [...record.removedNodes].some((node) => node instanceof Element))) {
        for (const element of [...pending, ...active.keys()]) {
          if (!element.isConnected) {
            show(element);
            seen.delete(element);
          }
        }
      }
      const added = records.flatMap((record) =>
        [...record.addedNodes].filter((node) => node instanceof Element),
      );
      if (added.length) register(added, true);
    });

    const showFocused = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      for (const element of [...pending, ...active.keys()]) {
        if (element.contains(event.target)) show(element);
      }
    };
    const stopAnimations = () => {
      for (const element of [...pending, ...active.keys()]) show(element);
    };
    const onPreference = () => {
      if (reduced.matches) stopAnimations();
    };

    mutations.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("focusin", showFocused);
    reduced.addEventListener("change", onPreference);

    return () => {
      stopAnimations();
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("focusin", showFocused);
      reduced.removeEventListener("change", onPreference);
    };
  }, []);

  useEffect(() => {
    if (typeof Element.prototype.animate !== "function" || typeof KeyframeEffect !== "function") return;

    const pointerMotion = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let surface: HTMLElement | null = null;
    let tilt: Animation | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const resetTilt = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      tilt?.cancel();
      tilt = null;
      surface = null;
    };

    const updateTilt = () => {
      frame = 0;
      if (!surface?.isConnected) return;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const horizontal = Math.min(1, Math.max(-1, (x - bounds.left) / bounds.width * 2 - 1));
      const vertical = Math.min(1, Math.max(-1, (y - bounds.top) / bounds.height * 2 - 1));
      // WAAPI keeps the pointer state out of the server-rendered style attribute.
      const angles = {
        "--tilt-x": `${(-vertical * 4).toFixed(2)}deg`,
        "--tilt-y": `${(horizontal * 5).toFixed(2)}deg`,
      };
      const keyframes = [angles, angles];
      if (tilt?.effect instanceof KeyframeEffect) {
        tilt.effect.setKeyframes(keyframes);
      } else {
        tilt = surface.animate(keyframes, { duration: 1, fill: "forwards" });
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!pointerMotion.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-tilt]")
        : null;
      if (target !== surface) resetTilt();
      if (!target) return;
      surface = target;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(updateTilt);
    };

    const onExit = (event: PointerEvent) => {
      if (surface && !(event.relatedTarget instanceof Node && surface.contains(event.relatedTarget))) {
        resetTilt();
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onExit);
    document.addEventListener("pointercancel", resetTilt);
    window.addEventListener("scroll", resetTilt, { passive: true });
    window.addEventListener("blur", resetTilt);
    pointerMotion.addEventListener("change", resetTilt);

    return () => {
      resetTilt();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onExit);
      document.removeEventListener("pointercancel", resetTilt);
      window.removeEventListener("scroll", resetTilt);
      window.removeEventListener("blur", resetTilt);
      pointerMotion.removeEventListener("change", resetTilt);
    };
  }, []);

  return null;
}

/** Cienka linia postępu przewijania na samej górze strony. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-accent will-change-transform"
    />
  );
}
