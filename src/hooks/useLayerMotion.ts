"use client";
import { useEffect, useRef } from "react";

export function useLayerMotion(kind: "hero" | "project") {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };

    let visible = true;
    function center() {
      stack.style.removeProperty("--pointer-x");
      stack.style.removeProperty("--pointer-y");
    }

    function follow(event: PointerEvent) {
      if (reduced.matches || event.pointerType === "touch" || !visible) return;
      stack.style.setProperty(
        "--pointer-x",
        String((2 * event.clientX) / innerWidth - 1),
      );
      stack.style.setProperty(
        "--pointer-y",
        String((2 * event.clientY) / innerHeight - 1),
      );
    }

    function separate() {
      if (reduced.matches) {
        center();
        stack.style.removeProperty("--spread");
        return;
      }
      const bounds = stack.getBoundingClientRect();
      visible = bounds.bottom > 0 && bounds.top < innerHeight;
      if (!visible) {
        center();
        return;
      }
      // The hero starts at the top. Project stacks open as their centers
      // travel from the lower viewport toward the navigation.
      const progress =
        kind === "hero"
          ? window.scrollY / (innerHeight * 0.4)
          : (0.75 - (bounds.top + bounds.height / 2) / innerHeight) / 0.5;
      stack.style.setProperty(
        "--spread",
        String(Math.max(0, Math.min(1, progress))),
      );
    }

    separate();
    window.addEventListener("pointermove", follow, options);
    document.documentElement.addEventListener("pointerleave", center, options);
    window.addEventListener("blur", center, options);
    window.addEventListener("scroll", separate, options);
    window.addEventListener("resize", separate, options);
    reduced.addEventListener("change", separate, options);
    return () => controller.abort();
  }, [kind]);

  return ref;
}
