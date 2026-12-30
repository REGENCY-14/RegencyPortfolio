"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { ThemeToggle } from "../motion/ThemeToggle";

export function Header() {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setExpanded(false);

  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <Link className="brand" href="/#top" onClick={close}>
        <i>
          O<span>Z</span>
        </i>{" "}
        Osman Zakaria
      </Link>
      <ThemeToggle />
      <button
        ref={toggle}
        className="open"
        aria-label="Toggle navigation"
        aria-controls="primary-nav"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <X /> : <Menu />}
      </button>
      <nav id="primary-nav" aria-label="Primary">
        <Link href="/#mission" onClick={close}>
          About
        </Link>
        <Link href="/#work" onClick={close}>
          Work
        </Link>
        <Link href="/resume" onClick={close}>
          Resume
        </Link>
        <Link className="blue" href="#contact" onClick={close}>
          Let’s talk ↗
        </Link>
      </nav>
    </header>
  );
}
