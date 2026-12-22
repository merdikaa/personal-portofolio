import Link from "next/link";
import { nav, site } from "@/data/site";

const linkClass = "-my-1 inline-block py-1 decoration-2 underline-offset-6 hover:underline";

export function SiteFooter() {
  return (
    <footer className="on-black border-t-2 border-white bg-black px-gutter py-12 text-base text-white">
      <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-8">
        <p className="font-semibold">
          {site.name}
          <span className="block font-normal">
            {site.role}, {site.location}
          </span>
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.github} className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={linkClass}>
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
        <p>© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
