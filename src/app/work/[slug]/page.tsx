import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { FooterCta } from "@/components/sections/FooterCta";

import { DetailChecklist } from "@/components/ui/DetailChecklist";
import { Button } from "@/components/ui/Button";

import { Display } from "@/components/Display";
import { TESTIMONIALS } from "@/data/testimonials";
import { WORK_PROJECTS } from "@/data/work";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Osman Zakaria`,
    description: project.summary,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  const index = WORK_PROJECTS.indexOf(project);
  const review = TESTIMONIALS[index];

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="case">
          <h1>{project.name}.</h1>
          <p>{project.role}</p>
          <Display project={project} index={index} />
          <h2>
            {
              [
                "Tracking investments in real time",
                "Keeping stock in sync",
                "Entering African markets",
                "Testing the checkout journey",
              ][index]
            }
          </h2>
          <p>{project.summary}</p>
          <a
            className="blue"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live site ↗
          </a>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-(--container-page)">
            <div className="mb-10 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-hairline px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="max-w-2xl text-lg leading-relaxed text-primary">
              {project.overview}
            </p>

            <h2 className="mb-6 mt-12 font-display text-2xl">Highlights</h2>
            <DetailChecklist items={project.highlights} />

            {review && (
              <blockquote>
                “{review.quote}”
                <cite>
                  {review.name} · {review.role}
                </cite>
              </blockquote>
            )}
            <Button href="/#contact" withArrow className="mt-12">
              Start a similar project
            </Button>
          </div>
        </section>
      </main>
      <FooterCta />
    </>
  );
}
