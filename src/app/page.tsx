import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ContactBand } from "@/components/contact-band";
import { SplitStage } from "@/components/split-stage";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** The headline is set twice, outlined and solid, and the line reveals each. */
function HeroTitle() {
  return (
    <>
      <span className="block">
        From <br className="md:hidden" />
        wireframe{" "}
      </span>
      <span data-objects className="my-3 block flex-1" />
      <span className="block text-right">
        to finished <br className="md:hidden" />
        site.
      </span>
    </>
  );
}

const heroTitleClass =
  "display absolute inset-x-0 top-20 bottom-(--hero-foot) flex flex-col px-gutter text-[min(13vw,4.5rem)] leading-[0.95] sm:top-24 md:text-[min(8.1vw,15svh)]";

export default function Home() {
  return (
    <>
      <SplitStage
        models={["box", "pawn", "drum"]}
        label="Move the line between wireframe and finished"
        sweep
        className="relative h-svh max-h-[68rem] min-h-[42rem] [--hero-foot:16rem] md:min-h-[36rem] md:[--hero-foot:10.5rem]"
        handleClassName="bottom-(--hero-foot) md:bottom-12"
      >
        <div className="pointer-events-none absolute inset-0 clip-wireframe">
          <h1 className={`${heroTitleClass} outlined`}>
            <HeroTitle />
          </h1>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 clip-finished">
          <p className={`${heroTitleClass} text-black`}>
            <HeroTitle />
          </p>
        </div>
        <div className="inverts pointer-events-none absolute inset-x-0 bottom-0 flex h-(--hero-foot) flex-col justify-center gap-6 px-gutter md:flex-row md:items-center md:justify-between">
          <p className="max-w-[34ch] font-medium">
            I’m {site.name}, a front-end developer. I build responsive websites with clean design
            and smooth interaction.
          </p>
          <div className="pointer-events-auto flex gap-3 self-start md:self-auto">
            <ButtonLink href="/work" on="black">
              See my work
            </ButtonLink>
            <ButtonLink href="/contact" on="black" variant="outline">
              Contact me
            </ButtonLink>
          </div>
        </div>
      </SplitStage>

      <section className="bg-white px-gutter py-section text-black">
        <h2 className="text-title font-semibold">Selected work</h2>
        <ul className="mt-8 border-b-2 border-black">
          {projects.map((project) => (
            <li key={project.slug} className="border-t-2 border-black">
              <Link
                href={`/work/${project.slug}`}
                prefetch
                className="group grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[1fr_24rem] lg:items-center lg:py-10"
              >
                <h3 className="display text-display outlined transition-colors duration-200 [--outlined-fill:#fff] [--outlined-line:#000] group-hover:[--outlined-fill:#000] group-focus-visible:[--outlined-fill:#000]">
                  {project.name}
                </h3>
                <p className="max-w-[44ch]">{project.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-black grid gap-10 bg-black px-gutter py-section text-white lg:grid-cols-[1fr_auto] lg:items-end">
        <p className="max-w-[30ch] text-[clamp(1.625rem,1rem+2.6vw,3.25rem)] leading-[1.15] font-semibold tracking-tight">
          I care about the parts you see and the parts you don’t: layouts that fit any screen, pages
          that load quickly, and code that’s easy to change later.
        </p>
        <ButtonLink href="/about" on="black" variant="outline" className="justify-self-start">
          About me
        </ButtonLink>
      </section>

      <ContactBand />
    </>
  );
}
