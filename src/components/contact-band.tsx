import { ButtonLink } from "./button-link";

export function ContactBand() {
  return (
    <section className="flex flex-wrap items-end justify-between gap-10 bg-white px-gutter py-section text-black">
      <h2 className="display max-w-[14ch] text-display">Need a website built?</h2>
      <ButtonLink href="/contact" on="white">
        Contact me
      </ButtonLink>
    </section>
  );
}
