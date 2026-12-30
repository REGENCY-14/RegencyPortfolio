"use client";

import { useEffect, useRef } from "react";
import { CircleCheck, CodeXml } from "lucide-react";

export function Signature() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const logo = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };

    function center() {
      logo.style.removeProperty("--pointer-x");
      logo.style.removeProperty("--pointer-y");
    }

    function follow(event: PointerEvent) {
      if (
        reduced.matches ||
        event.pointerType === "touch" ||
        window.scrollY > innerHeight
      )
        return;
      logo.style.setProperty(
        "--pointer-x",
        String((2 * event.clientX) / innerWidth - 1),
      );
      logo.style.setProperty(
        "--pointer-y",
        String((2 * event.clientY) / innerHeight - 1),
      );
    }

    function separate() {
      if (reduced.matches) {
        center();
        logo.style.removeProperty("--spread");
        return;
      }
      // Open the stack while the logo is still fully in view.
      const progress = Math.max(
        0,
        Math.min(1, window.scrollY / (innerHeight * 0.4)),
      );
      logo.style.setProperty("--spread", String(progress));
    }

    separate();
    window.addEventListener("pointermove", follow, options);
    document.documentElement.addEventListener("pointerleave", center, options);
    window.addEventListener("blur", center, options);
    window.addEventListener("scroll", separate, options);
    window.addEventListener("resize", separate, options);
    reduced.addEventListener("change", separate, options);
    return () => controller.abort();
  }, []);

  return (
    <div ref={ref} className="signature" aria-hidden="true">
      <div className="alloy" />
      <div className="sapphire" />
      <div className="lens">
        <CodeXml />
        <i>
          O<span>Z</span>
        </i>
        <CircleCheck />
      </div>
    </div>
  );
}
