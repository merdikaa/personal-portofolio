import { projects } from "./projects";

/** Tools behind this portfolio itself. */
const thisSite = [
  "HTML",
  "CSS",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Three.js",
  "Node.js",
  "GitHub",
];

export const tools = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Bootstrap",
  "Tailwind CSS",
  "React",
  "Next.js",
  "Three.js",
  "Node.js",
  "GitHub",
];

/** One column per piece of work, with the tools it really uses. */
export const usage = [
  ...projects.map((project) => ({
    name: project.name,
    href: `/work/${project.slug}`,
    tools: [...project.tools, "GitHub"],
  })),
  { name: "This site", href: null, tools: thisSite },
];
