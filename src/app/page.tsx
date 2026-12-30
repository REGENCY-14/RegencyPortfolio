import { ArrowDown, CodeXml, CircleCheck } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { FooterCta } from "@/components/sections/FooterCta";
import { Showcase } from "@/components/Showcase";
import { SERVICES } from "@/data/services";
import { ENGAGEMENTS } from "@/data/engagements";
import { FAQ_ITEMS } from "@/data/faq";
import { PROCESS_STEPS } from "@/data/process";
import { STATS } from "@/data/stats";
import { TOOLS } from "@/data/tools";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="intro" id="mission">
          <div>
            <p className="role">Frontend & QA Engineer</p>
            <h1>
              Hi, I’m <br />
              Osman Zakaria.
            </h1>
            <p className="bio">
              I build web interfaces and test the details that matter, from the
              numbers on an investment chart to the last item in stock at
              checkout.
            </p>
            <div className="actions">
              <a href="#work">
                Explore my work <ArrowDown size={17} />
              </a>
              <Link href="/resume">My resume ↗</Link>
            </div>
          </div>
          <div className="signature" aria-hidden="true">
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
        </section>
        <Showcase />
        <div className="chapters">
          <section>
            <h2>By the numbers.</h2>
            <div className="trio">
              {STATS.map((s) => (
                <div key={s.label}>
                  <strong>
                    {s.value.toLocaleString("en-US")}
                    {s.suffix}
                  </strong>
                  {s.label}
                </div>
              ))}
            </div>
          </section>
          <section id="services">
            <h2>What I do.</h2>
            {SERVICES.map((s) => (
              <Link className="line" href={"/services/" + s.slug} key={s.slug}>
                {s.title}
                <span>↗</span>
              </Link>
            ))}
            <p className="tools">{TOOLS.join("   ·   ")}</p>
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
                <span>↗</span>
              </Link>
            ))}
          </section>
          <section id="faq">
            <h2>Questions.</h2>
            {FAQ_ITEMS.map((q) => (
              <details key={q.question}>
                <summary className="line">{q.question}</summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </section>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
