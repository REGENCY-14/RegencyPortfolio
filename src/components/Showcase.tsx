"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WORK_PROJECTS } from "@/data/work";
import { ArrowOut } from "@/components/icons/ArrowOut";
import { Display, marks } from "./Display";

export function Showcase() {
  const [index, setIndex] = useState(0);
  const [selected, select] = useState(0);
  const preview = useRef<HTMLAnchorElement>(null);
  const folding = selected !== index;

  useEffect(() => {
    if (!folding) return;
    const image = new Image();
    image.src = WORK_PROJECTS[selected].image!;
    let cancelled = false;
    // Wait for both the panel movement and the next screenshot.
    const stage = preview.current?.querySelector(".stage");
    const closing = stage
      ?.getAnimations()
      .find(
        (motion) =>
          "transitionProperty" in motion &&
          motion.transitionProperty === "--fold",
      );
    Promise.allSettled([image.decode(), closing?.finished]).then(() => {
      if (!cancelled) setIndex(selected);
    });
    return () => {
      cancelled = true;
    };
  }, [folding, selected]);

  function choose(next: number) {
    select(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(next);
    }
  }
  const project = WORK_PROJECTS[index];
  const href = "/work/" + project.slug;
  return (
    <section id="work" className="showcase">
      <div>
        <h2 className="work-title">Built. Tested. Shipped.</h2>
      </div>
      <Link
        href={href}
        aria-label={"Explore " + project.name}
        ref={preview}
        data-folding={folding}
      >
        <Display project={project} index={index} slides={WORK_PROJECTS} />
      </Link>
      <div aria-live="polite">
        <h3 key={project.slug} className="swap-in">
          {project.name}
        </h3>
        <Link href={href} className="blue">
          Developer & QA views <ArrowOut />
        </Link>
      </div>
      <div className="dock" role="group" aria-label="Choose a project">
        {WORK_PROJECTS.map((p, i) => {
          const Mark = marks[i];
          return (
            <button
              key={p.slug}
              aria-pressed={selected === i}
              onClick={() => choose(i)}
            >
              <Mark />
              {i === 1 ? "Mukalim" : p.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
