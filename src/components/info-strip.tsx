import { infoStripItems } from "../lib/content/hero";

/**
 * Statyczny pasek informacji zamiast przewijanego marquee: lista usług
 * w jednym rzędzie, z małym kwadratem jako separatorem.
 */
export function InfoStrip() {
  return (
    <div className="border-y border-line bg-ink-2">
      <ul className="shell flex flex-wrap items-center gap-x-4 gap-y-2 py-4 font-mono text-caption text-muted">
        {infoStripItems.map((item, index) => (
          <li key={item} className="flex items-center gap-4">
            {index > 0 ? (
              <span aria-hidden="true" className="size-1 shrink-0 bg-accent" />
            ) : null}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
