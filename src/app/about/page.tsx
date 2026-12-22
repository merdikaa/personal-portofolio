import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { tools, usage } from "@/data/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Galang Merdika, front-end developer: work experience, what I aim for in a website, and the tools behind each project.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "It fits the device",
    body: "Layouts are built to work on every screen size, from phones to large displays.",
  },
  {
    title: "It loads quickly",
    body: "Efficient code and optimised images keep pages fast and interaction smooth.",
  },
  {
    title: "It looks clear",
    body: "Clean, modern interfaces where the next step is easy to find.",
  },
  {
    title: "It’s easy to change",
    body: "Well-structured code that I, or anyone who joins the project, can pick up later.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="bg-white px-gutter pt-36 pb-section text-black lg:pt-48">
        <h1 className="display max-w-[16ch] text-display">
          I’m a <span className="whitespace-nowrap">front-end</span> developer in {site.location}.
        </h1>
        <div className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          <p className="max-w-[36ch] text-lead font-medium">
            I’m {site.name}. I build responsive, high-quality websites with clean design, smooth
            interaction and a good experience for the people using them.
          </p>
          <p className="max-w-[56ch]">
            My published projects use HTML, CSS, JavaScript and Bootstrap. I’m now going deeper into
            JavaScript, TypeScript, React and Tailwind CSS. This site is built with React, Next.js,
            TypeScript, Tailwind CSS and Three.js.
          </p>
        </div>
      </header>

      <section className="border-t-2 border-black bg-white px-gutter py-section text-black">
        <h2 className="display text-display">Experience</h2>
        <ul className="mt-14 grid gap-12">
          {experience.map((job) => (
            <li
              key={`${job.company} ${job.period}`}
              className="grid gap-x-20 gap-y-4 lg:grid-cols-2"
            >
              <div>
                <h3 className="text-title font-semibold">{job.role}</h3>
                <p className="mt-2">
                  {job.company}, {job.type.toLowerCase()}
                </p>
                <p>{job.period}</p>
              </div>
              <p className="max-w-[56ch]">{job.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-black bg-black px-gutter py-section text-white">
        <h2 className="display text-display">What I aim for</h2>
        <dl className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle.title}>
              <dt className="text-title font-semibold">{principle.title}</dt>
              <dd className="mt-2 max-w-[46ch]">{principle.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-white px-gutter py-section text-black">
        <h2 className="display text-display">Tools, and where I used them</h2>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="size-5 border-2 border-black bg-black" /> Used
          </span>
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="size-5 border-2 border-black" /> Not used
          </span>
        </p>
        <table className="mt-10 w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Tools used in each project</caption>
          <thead>
            <tr className="border-b-2 border-black align-bottom">
              <th scope="col" className="w-[27%] pb-4">
                <span className="sr-only">Tool</span>
              </th>
              {usage.map((column) => (
                <th
                  key={column.name}
                  scope="col"
                  className="pr-1 pb-4 text-xs leading-tight max-[22.5rem]:text-[0.6875rem] font-semibold sm:pr-2 sm:text-body"
                >
                  {column.href ? (
                    <Link href={column.href} className="underline decoration-2 underline-offset-4">
                      {column.name}
                    </Link>
                  ) : (
                    column.name
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool} className="border-b-2 border-black">
                <th scope="row" className="py-3 pr-2 text-sm leading-tight font-semibold sm:text-body">
                  {tool}
                </th>
                {usage.map((column) => {
                  const used = column.tools.includes(tool);
                  return (
                    <td key={column.name} className="py-3">
                      <span
                        className={`block size-7 border-2 border-black sm:size-8 ${used ? "bg-black" : ""}`}
                      >
                        <span className="sr-only">{used ? "Used" : "Not used"}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="border-t-2 border-black">
        <ContactBand />
      </div>
    </>
  );
}
