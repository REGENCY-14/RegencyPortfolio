"use client";

import type { MouseEvent, ReactNode } from "react";

const EASE = "cubic-bezier(0.22, 0.7, 0.26, 1)";
const running = new WeakMap<HTMLDetailsElement, Animation>();

const isOpen = (details: HTMLDetailsElement) =>
  details.open && !details.hasAttribute("data-closing");

/**
 * The browser hides the content as soon as `open` is removed, so closing keeps
 * it open until the animation ends and sets `data-closing` for the marker
 * styles meanwhile.
 */
function animate(details: HTMLDetailsElement, opening: boolean) {
  const content = details.lastElementChild as HTMLElement;
  // Start from what is on screen, so a second tap reverses mid-flight.
  const from = details.open
    ? {
        height: content.offsetHeight + "px",
        opacity: getComputedStyle(content).opacity,
      }
    : { height: "0px", opacity: "0" };
  running.get(details)?.cancel();
  details.open = true;
  details.toggleAttribute("data-closing", !opening);
  const full = content.offsetHeight;
  const to = opening
    ? { height: full + "px", opacity: "1" }
    : { height: "0px", opacity: "0" };

  content.style.overflow = "hidden";
  const animation = content.animate([from, to], {
    duration: Math.min(460, 260 + full * 0.4),
    easing: EASE,
    // Hold the last frame until onfinish has closed the element.
    fill: "forwards",
  });
  running.set(details, animation);
  animation.onfinish = () => {
    if (!opening) details.open = false;
    details.removeAttribute("data-closing");
    content.style.overflow = "";
    animation.cancel();
    running.delete(details);
  };
}

/** Keep the tapped row still while a taller item above it collapses. */
function holdInPlace(summary: HTMLElement, details: HTMLDetailsElement[]) {
  const top = summary.getBoundingClientRect().top;
  const release = new AbortController();
  for (const type of ["wheel", "touchmove", "keydown"]) {
    window.addEventListener(type, () => release.abort(), {
      passive: true,
      signal: release.signal,
    });
  }
  function follow() {
    if (release.signal.aborted) return;
    const drift = summary.getBoundingClientRect().top - top;
    if (Math.abs(drift) >= 1) {
      window.scrollBy({ top: drift, behavior: "instant" });
    }
    if (details.some((item) => running.has(item))) requestAnimationFrame(follow);
    else release.abort();
  }
  follow();
}

/**
 * A native <details> whose height animates both ways. Opening one closes any
 * other in the same `group`. The native `name` attribute does that too, but it
 * closes the other instantly, without the animation.
 */
export function Disclosure({
  group,
  summary,
  summaryClassName,
  defaultOpen,
  children,
}: {
  group: string;
  summary: ReactNode;
  summaryClassName?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  function toggle(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    const row = event.currentTarget;
    const details = row.parentElement as HTMLDetailsElement;
    const opening = !isOpen(details);
    const others = opening
      ? Array.from(
          document.querySelectorAll<HTMLDetailsElement>("details[data-group]"),
        ).filter(
          (item) =>
            item !== details && item.dataset.group === group && isOpen(item),
        )
      : [];

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const change = (item: HTMLDetailsElement, open: boolean) => {
      if (reduced) item.open = open;
      else animate(item, open);
    };
    const top = row.getBoundingClientRect().top;
    others.forEach((item) => change(item, false));
    change(details, opening);

    if (!others.length) return;
    if (reduced) {
      window.scrollBy({
        top: row.getBoundingClientRect().top - top,
        behavior: "instant",
      });
    } else {
      holdInPlace(row, [details, ...others]);
    }
  }

  return (
    <details open={defaultOpen} data-group={group}>
      <summary className={summaryClassName} onClick={toggle}>
        {summary}
      </summary>
      <div className="flow-root">{children}</div>
    </details>
  );
}
