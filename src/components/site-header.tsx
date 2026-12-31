"use client";

import { useEffect, useRef, useState } from "react";
import {
  hasEmail,
  hasInstagram,
  navLinks,
  site,
} from "../lib/site";
import { setScrollLocked } from "../lib/scroll";
import { cn, revealDelay } from "../lib/utils";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MailIcon,
  MenuToggle,
} from "./icons";

function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#start"
      onClick={onClick}
      className="group flex items-center gap-4"
      aria-label="FRAMES BY FOTEK — początek strony"
    >
      <span
        aria-hidden="true"
        className="relative grid h-8 w-8 place-items-center rounded-[4px] border border-line transition-colors duration-200 group-hover:border-line-strong"
      >
        <span className="font-mono text-caption text-paper">F/F</span>
        <span className="absolute -right-px -top-px size-1 bg-accent" />
      </span>
      <span className="text-caption font-medium tracking-[.02em] text-paper">
        FRAMES <span className="text-dim">BY</span> FOTEK
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Chowanie nagłówka przy przewijaniu w dół, powrót przy ruchu w górę.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const sections = navLinks.flatMap(({ href }) => {
      const element = document.getElementById(href.slice(1));
      return element ? [{ href, element }] : [];
    }).reverse();

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);

      const guide = Math.max(96, window.innerHeight * 0.3);
      const section = sections.find(({ element }) => element.getBoundingClientRect().top <= guide);
      setActive(section?.href ?? navLinks[0].href);

      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setHidden(y > 160 && delta > 0 && !dialogRef.current?.open);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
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

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    setMenuOpen(true);
    setHidden(false);
    dialog.showModal();
    setScrollLocked(true);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  const onMenuClose = () => {
    if (dialogRef.current?.open) return;
    setMenuOpen(false);
    setScrollLocked(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      if (dialog?.open) setScrollLocked(false);
    };
  }, []);

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 border-b",
        scrolled
          ? "border-line bg-ink/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
      data-hidden={hidden ? "true" : "false"}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <BrandMark />

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontakt"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            Porozmawiajmy
            <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
          </a>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Otwórz menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-paper transition-colors hover:border-line-strong hover:bg-surface lg:hidden"
          >
            <MenuToggle open={menuOpen} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="menu-dialog lg:hidden"
        aria-label="Menu główne"
        onClose={onMenuClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeMenu();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line page-gutter">
            <BrandMark onClick={closeMenu} />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Zamknij menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-paper transition-colors hover:border-line-strong hover:bg-surface"
            >
              <MenuToggle open />
            </button>
          </div>

          <nav
            aria-label="Nawigacja mobilna"
            className="flex-1 overflow-y-auto page-gutter py-6"
          >
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.href} className="menu-item border-b border-line" style={revealDelay(index * 28)}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active === link.href ? "location" : undefined}
                    className="menu-link hover-row group flex items-center justify-between gap-4 rounded-lg py-4 text-paper"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="w-10 font-mono text-caption text-dim tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-lead sm:text-heading font-medium tracking-[-.02em] transition-colors duration-200 group-hover:text-paper">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4 text-dim group-hover:text-paper group-focus-visible:text-paper" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#kontakt"
                onClick={closeMenu}
                className="btn btn-primary w-full"
              >
                Porozmawiajmy
                <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
              </a>
            </div>
          </nav>

          <div className="shrink-0 border-t border-line page-gutter py-6">
            <p className="label text-dim">Kontakt</p>
            <div className="mt-4 flex flex-col gap-2">
              {hasEmail ? (
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link-line inline-flex w-fit items-center gap-2 text-copy text-paper"
                >
                  <MailIcon className="size-4 text-muted" />
                  {site.contact.email}
                </a>
              ) : null}

              {hasInstagram ? (
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line inline-flex w-fit items-center gap-2 text-copy text-paper"
                >
                  <InstagramIcon className="size-4 text-muted" />
                  {site.contact.instagramHandle}
                </a>
              ) : null}

              <p className="text-copy text-muted">{site.contact.location}</p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
