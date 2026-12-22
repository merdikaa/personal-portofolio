"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="inverts absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-gutter py-5 text-base font-semibold whitespace-nowrap max-[22.5rem]:gap-3 max-[22.5rem]:text-sm sm:py-7 sm:text-body">
      <Link href="/" className="-my-2 py-2" aria-current={pathname === "/" ? "page" : undefined}>
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-4 max-[22.5rem]:gap-3 sm:gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={
                  pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined
                }
                className="-my-2 block py-2 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
