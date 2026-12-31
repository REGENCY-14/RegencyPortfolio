"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Links to a section of the current page glide through CSS `scroll-behavior`.
 * For a section on another page Next.js jumps straight there, so this starts
 * the new page at the top and glides down instead. Only link clicks count:
 * back and forward keep their restored position.
 */
export function SectionGlide() {
  const pathname = usePathname();
  const pending = useRef("");

  useEffect(() => {
    function remember(event: MouseEvent) {
      const link = (event.target as Element).closest?.("a");
      const plain =
        event.button === 0 &&
        !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
      pending.current =
        plain &&
        link &&
        !link.target &&
        link.origin === location.origin &&
        link.pathname !== location.pathname
          ? link.hash.slice(1)
          : "";
    }
    function forget() {
      pending.current = "";
    }
    document.addEventListener("click", remember, true);
    window.addEventListener("popstate", forget);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("popstate", forget);
    };
  }, []);

  // Rendered after the page, so this runs after Next.js has scrolled and
  // before the browser paints.
  useLayoutEffect(() => {
    const id = pending.current;
    pending.current = "";
    if (!id || id === "top") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = document.getElementById(id);
    if (!target) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
  }, [pathname]);

  return null;
}
