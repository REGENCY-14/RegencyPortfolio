import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ArrowOut } from "@/components/icons/ArrowOut";
import { Disclosure } from "@/components/ui/Disclosure";
import { RESUME } from "@/data/resume";
import styles from "./Experience.module.css";

const milestones = [
  {
    company: "TallyHub GH",
    tools: "Point of sale · Inventory",
    href: "https://tallyhubgh.com/",
    label: "Visit TallyHub GH",
  },
  { company: "AmaliTech", tools: "Selenium · Selenide · REST Assured" },
  { company: "DataTalks Club", tools: "Python · Machine learning" },
  {
    company: "Bismuth Incorporation",
    tools: "React · Next.js · Git",
    href: "/work/bismuth",
    label: "See the project",
  },
  { company: "Z-Treebiz", tools: "Excel · Word" },
];

export function Career() {
  return (
    <section id="career">
      <h2>My journey.</h2>
      <ol className={styles.timeline}>
        {milestones.map(({ company, tools, href, label }, index) => {
          const job = RESUME.experience.find(
            (item) => item.company === company,
          );
          if (!job) return null;
          return (
            <li key={company} id={index === 0 ? "current-role" : undefined}>
              <Disclosure
                group="career"
                defaultOpen={index === 0}
                summary={
                  <>
                    <span>{job.period}</span>
                    <div>
                      {company}
                      <small>
                        {job.role} · {job.location}
                      </small>
                    </div>
                    <ChevronDown size={20} />
                  </>
                }
              >
                <div className={styles.story}>
                  <p>
                    {job.bullets
                      .map((text) => (text.endsWith(".") ? text : text + "."))
                      .join(" ")}
                  </p>
                  <small>{tools}</small>
                  {href && (
                    <a className="blue" href={href}>
                      {label} <ArrowOut />
                    </a>
                  )}
                </div>
              </Disclosure>
            </li>
          );
        })}
      </ol>
      <Link className="blue" href="/resume">
        Read my full resume <ArrowOut />
      </Link>
    </section>
  );
}
