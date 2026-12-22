import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...nav.map((item) => item.href),
    ...projects.map((project) => `/work/${project.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
