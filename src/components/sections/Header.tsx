"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { ThemeToggle } from "../motion/ThemeToggle";

export function Header() {
  const links = (
    <>
      <Link href="/#mission">About</Link>
      <Link href="/#work">Work</Link>
      <Link href="/resume">Resume</Link>
      <Link className="blue" href="#contact">
        Let’s talk ↗
      </Link>
    </>
  );
  return (
    <header className="mast">
      <Link className="brand" href="/#top">
        <i>
          O<span>Z</span>
        </i>{" "}
        Osman Zakaria
      </Link>
      <nav>{links}</nav>
      <ThemeToggle />
      <button
        className="open"
        aria-label="Toggle navigation"
        popoverTarget="mobile-links"
      >
        <Menu />
      </button>
      <div
        popover="auto"
        id="mobile-links"
        role="navigation"
        aria-label="Mobile navigation"
        onClick={(event) => event.currentTarget.hidePopover()}
      >
        {links}
      </div>
    </header>
  );
}
