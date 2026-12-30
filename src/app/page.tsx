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
        <Showcase />
        <div className="chapters">
          <section id="mission">
            <h2>Behind the interface.</h2>
            <p>
              I’m Osman Zakaria. I build frontends and test the paths people
              depend on, from checking a portfolio balance to buying the last
              item in stock.
            </p>
            <Link className="blue" href="/resume">
              Read my resume ↗
            </Link>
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
