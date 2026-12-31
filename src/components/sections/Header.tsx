"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ArrowOut } from "@/components/icons/ArrowOut";
import { ThemeToggle } from "../motion/ThemeToggle";

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 721px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const links = (
    <nav aria-label="Primary">
      <Link href="/#mission" onClick={close}>
        About
      </Link>
      <Link href="/#work" onClick={close}>
        Work
      </Link>
      <Link href="/#qa" onClick={close}>
        QA lab
      </Link>
      <Link href="/resume" onClick={close}>
        Resume
      </Link>
      <Link className="blue" href="#contact" onClick={close}>
        Let’s talk <ArrowOut />
      </Link>
    </nav>
  );

  return (
    <>
      <header className="mast">
        <Link className="brand" href="/#top">
          <i>
            O<span>Z</span>
          </i>{" "}
          Osman Zakaria
        </Link>
        {links}
        <ThemeToggle />
        <button
          className="open"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls="mobile-nav"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog
        ref={drawer}
        id="mobile-nav"
        aria-label="Site navigation"
        onClick={(event) => {
          if (event.clientX < event.currentTarget.getBoundingClientRect().left)
            close();
        }}
      >
        <div className="flex items-center justify-between">
          <span>Menu</span>
          <button
            aria-label="Close navigation"
            onClick={close}
            className="grid size-11 place-items-center"
          >
            <X />
          </button>
        </div>
        {links}
      </dialog>
    </>
  );
}
