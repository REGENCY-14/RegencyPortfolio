"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  Circle,
  CircleAlert,
  Headphones,
  LoaderCircle,
  Minus,
  Plus,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { WORK_PROJECTS } from "@/data/work";
import styles from "./QualityLab.module.css";

async function getFile(
  path: string,
  type: string,
  method: "GET" | "HEAD" = "GET",
) {
  const response = await fetch(path, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(path + " returned HTTP " + response.status);
  if (!response.headers.get("content-type")?.includes(type))
    throw new Error("Unexpected file type at " + path);
  return response;
}

const checks = [
  {
    name: "Viewport fit",
    action: "Measuring the page against your screen…",
    run: () => {
      const root = document.documentElement;
      const extra = root.scrollWidth - root.clientWidth;
      if (extra > 0) throw new Error(extra + " px of horizontal overflow");
      return "No horizontal overflow at " + root.clientWidth + " px";
    },
  },
  {
    name: "Navigation targets",
    action: "Matching links to page sections…",
    run: () => {
      const links = Array.from(
        document.querySelectorAll<HTMLAnchorElement>("a[href]"),
      );
      const targets = new Set(
        links
          .filter(
            (a) => a.origin === location.origin && a.pathname === "/" && a.hash,
          )
          .map((a) => a.hash.slice(1)),
      );
      const missing = [...targets].filter((id) => !document.getElementById(id));
      if (!targets.size || missing.length)
        throw new Error(
          "Missing targets: " + (missing.join(", ") || "no section links"),
        );
      return targets.size + " unique section links resolved";
    },
  },
  {
    name: "Project images",
    action: "Decoding previews and checking alt text…",
    run: async () => {
      const images = Array.from(
        document.querySelectorAll<HTMLImageElement>(".stage .screen img"),
      );
      if (images.length !== WORK_PROJECTS.length)
        throw new Error(
          "Expected " +
            WORK_PROJECTS.length +
            " previews, found " +
            images.length,
        );
      for (const image of images) {
        await image.decode();
        if (!image.naturalWidth || !image.alt.trim())
          throw new Error("Check image or alt text for " + image.src);
      }
      return images.length + " previews decoded with alt text";
    },
  },
  {
    name: "Case studies",
    action: "Loading project pages and checking headings…",
    run: async () => {
      await Promise.all(
        WORK_PROJECTS.map(async (project) => {
          const response = await getFile("/work/" + project.slug, "text/html");
          const html = new DOMParser().parseFromString(
            await response.text(),
            "text/html",
          );
          if (!html.querySelector("h1")?.textContent?.includes(project.name))
            throw new Error(project.name + " heading missing");
        }),
      );
      return WORK_PROJECTS.length + " project pages returned matching headings";
    },
  },
  {
    name: "Resume & CV metadata",
    action: "Checking the resume link, PDF type and size…",
    run: async () => {
      const page = await getFile("/resume", "text/html");
      const html = new DOMParser().parseFromString(
        await page.text(),
        "text/html",
      );
      const path = html.querySelector("a[download]")?.getAttribute("href");
      if (!path?.startsWith("/files/"))
        throw new Error("CV download link missing");
      const pdf = await getFile(path, "application/pdf", "HEAD");
      const size = Number(pdf.headers.get("content-length"));
      if (!(size > 0)) throw new Error("Missing or empty CV size");
      return (
        "Resume loaded · PDF type and size confirmed (" +
        Math.round(size / 1024) +
        " KB)"
      );
    },
  },
];

type Result = { ok: boolean; detail: string };
const money = (value: number) => "GH₵" + value.toFixed(2);
const rules = [
  {
    name: "Stock limit",
    hint: "Try adding a fourth pair.",
    fix: "Check stock before increasing the quantity.",
  },
  {
    name: "Discount",
    hint: "Apply SAVE10 and check the savings.",
    fix: "Multiply the subtotal by 10% instead of deducting a flat amount.",
  },
  {
    name: "Free delivery",
    hint: "Try exactly GH₵300 before discounts.",
    fix: "Include orders equal to the threshold using ≥.",
  },
];

function scrollToIssue(element: HTMLElement | null) {
  if (!matchMedia("(max-width: 760px)").matches) return;
  element?.scrollIntoView({
    block: "center",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}

function Checkout() {
  const basket = useRef<HTMLDivElement>(null);
  const reports = useRef<(HTMLDivElement | null)[]>([]);
  const previous = useRef<boolean[]>([]);
  const [qty, setQty] = useState(1);
  const [promo, setPromo] = useState(false);
  const [fixed, setFixed] = useState([false, false, false]);
  const [repaired, setRepaired] = useState<number | null>(null);
  const [highlight, setHighlight] = useState<number | null>(null);
  const [hints, setHints] = useState(false);
  const subtotal = 150 * qty;
  const discount = promo ? (fixed[1] ? subtotal * 0.1 : 10) : 0;
  const delivery = (fixed[2] ? subtotal >= 300 : subtotal > 300) ? 0 : 20;
  const failures = [
    qty > 3 ? "Expected a maximum of 3. The basket accepted " + qty + "." : "",
    promo && discount !== subtotal * 0.1
      ? "Expected " +
        money(subtotal * 0.1) +
        " off. Received " +
        money(discount) +
        "."
      : "",
    subtotal >= 300 && delivery > 0
      ? "Expected free delivery. Charged " + money(delivery) + "."
      : "",
  ];
  // Only follow a newly exposed defect, not changes to an existing report.
  useEffect(() => {
    const active = failures.map(Boolean);
    const found = active.findIndex(
      (failed, i) => failed && !previous.current[i],
    );
    previous.current = active;
    if (found >= 0) scrollToIssue(reports.current[found]);
  });

  useEffect(() => {
    if (repaired === null) return;
    // Wait for the basket to settle, including on browsers without scrollend.
    let timer: number;
    function reveal() {
      window.removeEventListener("scroll", schedule);
      setHighlight(repaired);
      timer = window.setTimeout(() => setHighlight(null), 1500);
    }
    function schedule() {
      window.clearTimeout(timer);
      timer = window.setTimeout(reveal, 100);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    scrollToIssue(basket.current);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.clearTimeout(timer);
    };
  }, [repaired]);

  function repair(i: number) {
    if (i === 0) setQty(3);
    setFixed((old) => old.map((v, j) => v || j === i));
    if (matchMedia("(max-width: 760px)").matches) {
      setHighlight(null);
      setRepaired(i);
    }
  }
  return (
    <div className={styles.grid}>
      <div ref={basket} className={styles.checkout}>
        <span className={styles.label}>Demo checkout</span>
        <div className={styles.product}>
          <Headphones size={46} strokeWidth={1.4} />
          <div>
            <b>Studio headphones</b>
            <small>GH₵150 each · 3 in stock</small>
          </div>
        </div>
        <div className={styles.row} data-fixed={highlight === 0}>
          Quantity
          <div className={styles.stepper}>
            <button
              aria-label="Remove one"
              disabled={qty === 1}
              onClick={() => setQty(qty - 1)}
            >
              <Minus size={16} />
            </button>
            {qty}
            <button
              aria-label="Add one"
              disabled={qty >= (fixed[0] ? 3 : 6)}
              onClick={() => setQty(qty + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
        <label className={styles.coupon}>
          <input
            type="checkbox"
            checked={promo}
            onChange={(e) => setPromo(e.target.checked)}
          />{" "}
          SAVE10 · 10% off
        </label>
        <div className={styles.row}>
          Subtotal<span>{money(subtotal)}</span>
        </div>
        <div className={styles.row} data-fixed={highlight === 1}>
          Discount<span>−{money(discount)}</span>
        </div>
        <div className={styles.row} data-fixed={highlight === 2}>
          Delivery<span>{money(delivery)}</span>
        </div>
        <small>Free from GH₵300 before discounts.</small>
        <div className={styles.total}>
          Total <b>{money(subtotal - discount + delivery)}</b>
        </div>
      </div>
      <div className={styles.report}>
        <span className={styles.label}>QA playground</span>
        <h3>
          {fixed.every(Boolean) ? "All three fixed." : "Find three bugs."}
        </h3>
        <p>
          Change the basket to expose a bug. Apply the fix, then try the same
          steps again.
        </p>
        <div aria-live="polite">
          {rules.map((rule, i) => (
            <div
              className={styles.issue}
              key={rule.name}
              ref={(node) => {
                reports.current[i] = node;
              }}
            >
              <div className={styles.row}>
                <b>{rule.name}</b>
                <span
                  className={
                    failures[i] ? styles.fail : fixed[i] ? styles.pass : ""
                  }
                >
                  {failures[i] ? "Bug found" : fixed[i] ? "Fixed" : "Explore"}
                </span>
              </div>
              {failures[i] ? (
                <>
                  <small>{failures[i]}</small>
                  <small>
                    <b>Suggested fix</b> · {rule.fix}
                  </small>
                  <button className={styles.link} onClick={() => repair(i)}>
                    Apply fix <ArrowRight size={16} />
                  </button>
                </>
              ) : fixed[i] ? (
                <small>{rule.fix}</small>
              ) : (
                <div className={styles.hint} data-open={hints}>
                  <div>
                    <small>{rule.hint}</small>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <button
          className={styles.backToBasket}
          onClick={() => scrollToIssue(basket.current)}
        >
          ↑ Back to basket
        </button>
        <div className={styles.row}>
          <button className={styles.link} onClick={() => setHints(!hints)}>
            {hints ? "Hide hints" : "Show hints"}
          </button>
          <button
            className={styles.link}
            onClick={() => {
              setFixed([false, false, false]);
              setRepaired(null);
              setHighlight(null);
              setPromo(false);
              setQty(1);
              setHints(false);
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}

const pause = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export function QualityLab() {
  const [live, setLive] = useState(false);
  const [running, setRunning] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [results, setResults] = useState<Result[]>([]);
  const section = useRef<HTMLElement>(null);
  const passed = results.filter((r) => r.ok).length;
  const follow = useRef(false);
  const currentRow = useRef<HTMLDivElement>(null);
  const summary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    function stopFollowing() {
      follow.current = false;
    }
    window.addEventListener("touchmove", stopFollowing, { passive: true });
    window.addEventListener("wheel", stopFollowing, { passive: true });
    return () => {
      window.removeEventListener("touchmove", stopFollowing);
      window.removeEventListener("wheel", stopFollowing);
    };
  }, [running]);

  useEffect(() => {
    if (!live || !follow.current || !matchMedia("(max-width: 760px)").matches)
      return;
    // Hold the last row in place during the pause between checks.
    if (running && activeIndex < 0) return;
    const target = running ? currentRow.current : summary.current;
    target?.scrollIntoView({
      block: running ? "center" : "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    if (!running) follow.current = false;
  }, [activeIndex, live, running]);

  async function run() {
    follow.current = true;
    setLive(true);
    section.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ block: "start" });
    if (running) return;
    setRunning(true);
    setResults([]);
    for (const [index, check] of checks.entries()) {
      if (!section.current) return;
      setActiveIndex(index);
      // Keep fast checks readable without adding a full delay to slow requests.
      const minimum = pause(1150);
      await pause(100);
      let result: Result;
      try {
        result = { ok: true, detail: await check.run() };
      } catch (error) {
        result = {
          ok: false,
          detail:
            error instanceof Error ? error.message : "Could not complete check",
        };
      }
      await minimum;
      setActiveIndex(-1);
      setResults((previous) => [...previous, result]);
      await pause(
        index === checks.length - 1 && matchMedia("(max-width: 760px)").matches
          ? 900
          : 300,
      );
    }
    setRunning(false);
  }
  return (
    <section
      className={styles.lab}
      id="qa"
      ref={section}
      tabIndex={-1}
      aria-labelledby="qa-title"
    >
      <form
        id="test-portfolio"
        onSubmit={(e) => {
          e.preventDefault();
          void run();
        }}
      />
      <div className={styles.heading}>
        <h2 id="qa-title">Quality lab.</h2>
        <div className={styles.switcher}>
          <button aria-pressed={!live} onClick={() => setLive(false)}>
            <Bug size={17} />
            Playground
          </button>
          <button aria-pressed={live} onClick={() => setLive(true)}>
            <ScanLine size={17} />
            Live checks
          </button>
        </div>
      </div>
      <div className={styles.panel}>
        <div hidden={live}>
          <Checkout />
        </div>
        <div hidden={!live}>
          <div className={styles.grid}>
            <div ref={summary} className={styles.overview}>
              <span className={styles.label}>This portfolio · Live checks</span>
              <h3 aria-live="polite">
                {running
                  ? "Check " +
                    Math.max(1, activeIndex + 1, results.length) +
                    " of " +
                    checks.length
                  : results.length
                    ? passed + " of " + checks.length + " passed"
                    : "Run a check."}
              </h3>
              <div
                className={styles.track}
                role="progressbar"
                aria-label="Checks completed"
                aria-valuemin={0}
                aria-valuemax={checks.length}
                aria-valuenow={results.length}
              >
                <div
                  style={{
                    transform: "scaleX(" + results.length / checks.length + ")",
                  }}
                />
              </div>
              <p aria-live="polite">
                {running
                  ? activeIndex >= 0
                    ? checks[activeIndex].action
                    : results.length
                      ? checks[results.length - 1].name +
                        (results[results.length - 1].ok
                          ? " passed."
                          : " failed.")
                      : "Starting checks…"
                  : results.length
                    ? "Results from this browser and connection. Run again to retest."
                    : "Inspect this page and check the project pages and CV from your browser."}
              </p>
              <button
                className={styles.run}
                disabled={running}
                form="test-portfolio"
                type="submit"
              >
                <ScanLine size={19} />
                {running
                  ? "Running checks"
                  : results.length
                    ? "Run again"
                    : "Test this portfolio"}
              </button>
            </div>
            <div className={styles.report}>
              {checks.map((check, i) => {
                const result = results[i],
                  active = activeIndex === i;
                const Icon = result
                  ? result.ok
                    ? CheckCircle2
                    : CircleAlert
                  : active
                    ? LoaderCircle
                    : Circle;
                return (
                  <div
                    ref={active ? currentRow : null}
                    className={styles.check}
                    data-active={active}
                    key={check.name}
                  >
                    <Icon
                      aria-label={
                        result
                          ? result.ok
                            ? "Passed"
                            : "Failed"
                          : active
                            ? "Running"
                            : "Waiting"
                      }
                      size={21}
                      className={
                        result
                          ? result.ok
                            ? styles.pass
                            : styles.fail
                          : active
                            ? "animate-spin"
                            : ""
                      }
                    />
                    <div>
                      <b>{check.name}</b>
                      <small
                        key={result ? "done" : active ? "active" : "waiting"}
                      >
                        {result?.detail ?? (active ? check.action : "Waiting")}
                      </small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
