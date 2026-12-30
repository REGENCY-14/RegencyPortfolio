"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { ThemeToggle } from "../motion/ThemeToggle";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const links = (
    <>
      <Link href="/#work">Work</Link>
      <Link href="/resume">Resume</Link>
      <Link className="blue" href="#contact">
        Let’s talk ↗
      </Link>
    </>
  );
  return (
    <header id="top" className="mast">
      <Link className="brand" href="/">
        <i>
          O<span>Z</span>
        </i>{" "}
        Osman Zakaria
      </Link>
      <nav>{links}</nav>
      <ThemeToggle />
      <button
        className="open"
        aria-label="Open menu"
        onClick={() => menu.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        ref={menu}
        aria-label="Navigation"
        onClick={() => menu.current?.close()}
      >
        <button aria-label="Close menu">
          <X />
        </button>
        {links}
      </dialog>
    </header>
  );
}
