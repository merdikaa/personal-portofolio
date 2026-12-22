import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { DrumPads } from "@/components/drum-pads";
import { SplitImage } from "@/components/split-image";
import { SplitStage } from "@/components/split-stage";
import { getNextProject, getProject, projects } from "@/data/projects";

/**
 * The whole page depends on the slug, so there is no shared shell to show first.
 * Links here use `prefetch`, which loads the finished static page ahead of a click.
 */
export const instant = false;

const list = new Intl.ListFormat("en-GB", { type: "conjunction" });

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  return (
    <article>
      <header className="on-black relative bg-black text-white lg:min-h-[46rem]">
        <div className="pointer-events-none relative z-10 px-gutter pt-36 pb-14 lg:flex lg:min-h-[46rem] lg:w-[56%] lg:flex-col lg:justify-end lg:pb-20">
          <h1 className="display text-display">{project.name}</h1>
          <p className="mt-6 max-w-[34ch] text-lead">{project.summary}</p>
          <p className="mt-4 max-w-[42ch]">
            Built in {project.year} with {list.format(project.tools)}.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-wrap gap-3 self-start">
            <ButtonLink href={project.demo} on="black" target="_blank">
              Open the live page
            </ButtonLink>
            <ButtonLink href={project.repo} on="black" variant="outline" target="_blank">
              Source on GitHub
            </ButtonLink>
          </div>
        </div>
        <SplitStage
          models={[project.model]}
          label="Move the line between wireframe and finished"
          className="relative h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]"
          handleClassName="bottom-6 lg:bottom-10"
        >
          <div data-objects className="pointer-events-none absolute inset-x-0 top-6 bottom-24 lg:top-20 lg:bottom-28" />
        </SplitStage>
      </header>

      <section
        aria-label="Wireframe and finished page"
        className="border-t-2 border-black bg-white px-gutter py-section text-black"
      >
        <SplitImage image={project.image} name={project.name} sizes="92vw" />
        <p className="mt-5">
          Left of the line is the page’s real structure, drawn from its HTML. Right of it is the
          page as built.
        </p>
      </section>

      <section className="grid gap-14 bg-white px-gutter pb-section text-black lg:grid-cols-2 lg:gap-20">
        <p className="max-w-[36ch] text-lead font-medium">{project.intro}</p>
        <dl className="grid gap-9">
          {project.details.map((detail) => (
            <div key={detail.title}>
              <dt className="text-title font-semibold">{detail.title}</dt>
              <dd className="mt-2 max-w-[56ch]">{detail.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.slug === "drum-bass" && (
        <section className="on-black bg-black px-gutter py-section text-white">
          <h2 className="display text-display">Play it here</h2>
          <p className="mt-5 mb-12 max-w-[48ch] text-lead">
            Use the letters on your keyboard, or tap the pads.
          </p>
          <DrumPads />
        </section>
      )}

      <Link
        href={`/work/${next.slug}`}
        prefetch
        className="group block border-t-2 border-black bg-white px-gutter py-section text-black -outline-offset-8"
      >
        <span className="text-title font-semibold">Next project</span>
        <span className="display outlined mt-4 block text-display transition-colors duration-200 [--outlined-fill:#fff] [--outlined-line:#000] group-hover:[--outlined-fill:#000] group-focus-visible:[--outlined-fill:#000]">
          {next.name}
        </span>
      </Link>
    </article>
  );
}
