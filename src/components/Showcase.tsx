"use client";
import Link from "next/link";
import { useState } from "react";
import { WORK_PROJECTS } from "@/data/work";
import { Display, marks } from "./Display";

export function Showcase() {
  const [index, select] = useState(0);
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
        key={project.slug}
      >
        <Display project={project} index={index} />
      </Link>
      <div aria-live="polite">
        <h3>{project.name}</h3>
        <Link href={href} className="blue">
          View case study ↗
        </Link>
      </div>
      <div className="dock" role="group" aria-label="Choose a project">
        {WORK_PROJECTS.map((p, i) => {
          const Mark = marks[i];
          return (
            <button
              key={p.slug}
              aria-pressed={index === i}
              onClick={() => select(i)}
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
