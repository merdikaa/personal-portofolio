import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="on-black flex min-h-svh flex-col justify-end bg-black px-gutter pt-36 pb-20 text-white">
      <h1 className="display outlined max-w-[14ch] text-display">This page doesn’t exist.</h1>
      <p className="mt-6 max-w-[44ch] text-lead">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" on="black">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/work" on="black" variant="outline">
          See my work
        </ButtonLink>
      </div>
    </section>
  );
}
