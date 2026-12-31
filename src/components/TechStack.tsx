"use client";
import { useRef, useState } from "react";
import {
  Atom,
  Layers,
  Palette,
  Braces,
  MonitorCheck,
  MousePointer2,
  Globe,
  Send,
  ClipboardList,
  FileCheck,
  GitBranch,
  Terminal,
} from "lucide-react";
import styles from "./Experience.module.css";

const tools = [
  {
    name: "React",
    icon: Atom,
    area: "Frontend",
    text: "I used React on the Bismuth site to update content without rebuilding the entire page.",
  },
  {
    name: "Next.js",
    icon: Layers,
    area: "Frontend",
    text: "I built the AUREX dashboard in Next.js, including responsive views for investment data.",
  },
  {
    name: "TypeScript",
    icon: Braces,
    area: "Frontend",
    text: "This portfolio uses TypeScript to keep each project’s screenshots, links and case study content consistent.",
  },
  {
    name: "Tailwind CSS",
    icon: Palette,
    area: "Styling",
    text: "I used Tailwind CSS to adapt the BitLabs STEM showcase to different screen sizes.",
  },
  {
    name: "Playwright",
    icon: MonitorCheck,
    area: "Browser testing",
    text: "A browser test can add an item, apply a discount and compare the total against the expected amount.",
  },
  {
    name: "Selenium",
    icon: MousePointer2,
    area: "UI automation",
    text: "At AmaliTech, I used Selenium and Selenide to automate browser tests based on acceptance criteria.",
  },
  {
    name: "REST Assured",
    icon: Globe,
    area: "API automation",
    text: "At AmaliTech, I used REST Assured to check API responses as part of automated regression testing.",
  },
  {
    name: "Postman",
    icon: Send,
    area: "API testing",
    text: "Sending requests with different inputs helps isolate whether a defect originates in the interface or the API.",
  },
  {
    name: "Jira",
    icon: ClipboardList,
    area: "Defect tracking",
    text: "A useful bug report includes steps to reproduce the issue, the expected outcome and what actually happened.",
  },
  {
    name: "Xray",
    icon: FileCheck,
    area: "Test management",
    text: "Linking test cases to requirements makes it easier to spot missing coverage before a release.",
  },
  {
    name: "Git",
    icon: GitBranch,
    area: "Version control",
    text: "I used Git to coordinate frontend changes with the Bismuth team. This redesign also lives on its own branch.",
  },
  {
    name: "Python",
    icon: Terminal,
    area: "Machine learning",
    text: "I worked with Python during four months of machine learning and deep learning training at DataTalks Club.",
  },
];

export function TechStack() {
  const [selected, select] = useState(0);
  const details = useRef<HTMLDivElement>(null);
  const tool = tools[selected];

  function showTool(index: number) {
    select(index);
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    details.current?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section id="stack">
      <h2>My tech stack.</h2>
      <div className={styles.stack}>
        <div ref={details} className={styles.feature} aria-live="polite">
          <div key={tool.name}>
            <tool.icon size={58} strokeWidth={1.25} aria-hidden />
            <small>{tool.area}</small>
            <h3>{tool.name}</h3>
            <p>{tool.text}</p>
          </div>
        </div>
        <div role="group" aria-label="Explore tools" className={styles.tools}>
          {tools.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              onClick={() => showTool(i)}
            >
              <Icon size={25} strokeWidth={1.6} aria-hidden />
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
