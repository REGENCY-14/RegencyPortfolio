"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const targets = [
  ".showcase > *",
  ".chapters section > :not(.trio, ol)",
  "#career li",
  ".chapters .trio > *",
  ".case > :not(.stage)",
  "main > section:nth-of-type(2) > div > *",
  "footer",
].join(", ");

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // Leave content visible until the observer sees it enter from below.
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 0) continue;

        const element = entry.target as HTMLElement;
        element.style.setProperty(
          "--reveal-delay",
          Math.min(order++, 3) * 45 + "ms",
        );
        element.classList.add("scroll-reveal");
      }
    });

    document.querySelectorAll(targets).forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(element);
      }
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
