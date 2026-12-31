import { QualityLab } from "@/components/QualityLab";
import lab from "@/components/QualityLab.module.css";
import { Counter } from "@/components/ui/Counter";
import { ArrowDown, ArrowUpRight, ScanLine } from "lucide-react";
import { Signature } from "@/components/Signature";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { FooterCta } from "@/components/sections/FooterCta";
import { Showcase } from "@/components/Showcase";
import { SERVICES } from "@/data/services";
import { ENGAGEMENTS } from "@/data/engagements";
import { FAQ_ITEMS } from "@/data/faq";
import { PROCESS_STEPS } from "@/data/process";
import { STATS } from "@/data/stats";
import { ArrowOut } from "@/components/icons/ArrowOut";
import { Disclosure } from "@/components/ui/Disclosure";
import { Career } from "@/components/Career";
import { TechStack } from "@/components/TechStack";

function TypeLine({
  text,
  start,
  step = 36,
}: {
  text: string;
  start: number;
  step?: number;
}) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(/( +)/).map((word, i, words) => {
          if (!word.trim()) return word;
          const offset = words.slice(0, i).join("").length;
          return (
            <span key={i} className="whitespace-nowrap">
              {Array.from(word, (letter, j) => (
                <span
                  className="typed"
                  key={j}
                  style={{ animationDelay: start + (offset + j) * step + "ms" }}
                >
                  {letter}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="intro" id="mission">
          <div>
            <p className="role">
              <TypeLine text="Frontend & QA Engineer" start={0} step={18} />
            </p>
            <h1>
              <TypeLine text="Hi, I’m" start={420} />
              <br />
              <TypeLine text="Osman Zakaria." start={740} />
            </h1>
            <p className="bio">
              <TypeLine
                text="I build web interfaces and test the details that matter, from the numbers on an investment chart to the last item in stock at checkout."
                start={1300}
                step={13}
              />
            </p>
            <div className="actions">
              <a href="#work">
                Explore my work <ArrowDown size={17} />
              </a>
              <Link href="/resume">
                <span>
                  My resume <ArrowOut />
                </span>
              </Link>
            </div>
            <button type="submit" form="test-portfolio" className={lab.launch}>
              <ScanLine size={17} /> Test this portfolio
            </button>
          </div>
          <Signature />
        </section>
        <Showcase />
        <QualityLab />
        <nav className="experience-links" aria-label="Explore experience">
          <a href="#career">Career timeline ↓</a>
          <a href="#stack">Tech stack ↓</a>
        </nav>
        <div className="chapters">
          <section>
            <h2>By the numbers.</h2>
            <div className="trio">
              {STATS.map((s) => (
                <div key={s.label}>
                  <strong>
                    <Counter
                      value={s.value}
                      suffix={s.suffix}
                      className="tabular-nums"
                    />
                  </strong>
                  {s.label}
                </div>
              ))}
            </div>
          </section>
          <Career />
          <TechStack />
          <section id="services">
            <h2>What I do.</h2>
            {SERVICES.map((s) => (
              <Link className="line" href={"/services/" + s.slug} key={s.slug}>
                {s.title}
                <ArrowUpRight size="1em" strokeWidth={1.7} aria-hidden />
              </Link>
            ))}
          </section>
          <section>
            <h2>How I work.</h2>
            <div className="trio">
              {PROCESS_STEPS.map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  {s.description}
                </div>
              ))}
            </div>
          </section>
          <section id="engagement">
            <h2>Work with me.</h2>
            {ENGAGEMENTS.map((e) => (
              <Link key={e.id} className="line" href={"/engagement/" + e.id}>
                {e.title}
                <ArrowUpRight size="1em" strokeWidth={1.7} aria-hidden />
              </Link>
            ))}
          </section>
          <section id="faq">
            <h2>Questions.</h2>
            {FAQ_ITEMS.map((q) => (
              <Disclosure
                key={q.question}
                group="faq"
                summary={q.question}
                summaryClassName="line"
              >
                <p>{q.answer}</p>
              </Disclosure>
            ))}
          </section>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
