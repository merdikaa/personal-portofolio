import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ContactBand } from "@/components/contact-band";
import { SplitImage } from "@/components/split-image";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Three front-end projects by Galang Merdika: a moving company page, a chess course page and a playable drum kit.",
  alternates: { canonical: "/work" },
};

const black = "on-black bg-black text-white";
const white = "bg-white text-black";

export default function WorkPage() {
  return (
    <>
      <header className="grid gap-6 bg-white px-gutter pt-36 pb-16 text-black lg:grid-cols-[1fr_24rem] lg:items-end lg:pt-48 lg:pb-20">
        <h1 className="display text-display">Work</h1>
        <p>
          Three projects, each shown as its wireframe and as the finished page. Drag the line to
          compare them.
        </p>
      </header>

      {/* Laid out like a chessboard: the colours swap on every row */}
      <ul>
        {projects.map((project, index) => {
          const flipped = index % 2 === 1;
          return (
            <li key={project.slug} className="grid border-t-2 border-black lg:grid-cols-2">
              <div
                className={`flex flex-col justify-between gap-10 px-gutter py-14 lg:py-20 ${
                  flipped ? `${white} max-lg:bg-black max-lg:text-white` : black
                }`}
              >
                <div>
                  <h2 className="display text-[clamp(2rem,1rem+3.4vw,4rem)] leading-none">
                    <Link
                      href={`/work/${project.slug}`}
                      prefetch
                      className="decoration-4 underline-offset-8 hover:underline"
                    >
                      {project.name}
                    </Link>
                  </h2>
                  <p className="mt-6 max-w-[38ch] text-lead">{project.summary}</p>
                </div>
                <ButtonLink
                  href={`/work/${project.slug}`}
                  on={flipped ? "white" : "black"}
                  className={`self-start ${flipped ? "max-lg:border-white max-lg:bg-white max-lg:text-black max-lg:hover:bg-black max-lg:hover:text-white" : ""}`}
                >
                  Read about it<span className="sr-only">: {project.name}</span>
                </ButtonLink>
              </div>
              <div
                className={`flex items-center px-gutter py-14 lg:px-14 lg:py-20 ${
                  flipped ? `${black} max-lg:bg-white max-lg:text-black` : white
                }`}
              >
                <SplitImage
                  image={project.image}
                  name={project.name}
                  sizes="(min-width: 64rem) 45vw, 92vw"
                  eager={index === 0}
                  className="w-full"
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="border-t-2 border-black">
        <ContactBand />
      </div>
    </>
  );
}
