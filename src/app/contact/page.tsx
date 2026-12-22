import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CopyButton } from "@/components/copy-button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Galang Merdika by email, LinkedIn or GitHub.",
  alternates: { canonical: "/contact" },
};

const helpful = [
  "What the site is for and who will use it",
  "The pages or features you already know you need",
  "When you’d like it to be ready",
];

const profiles = [
  { label: "LinkedIn", href: site.linkedin, text: "linkedin.com/in/galangmerdika" },
  { label: "GitHub", href: site.github, text: "github.com/merdikaa" },
];

export default function ContactPage() {
  return (
    <div className="grid lg:min-h-svh lg:grid-cols-2">
      <div className="on-black flex flex-col justify-end bg-black px-gutter pt-40 pb-16 text-white lg:py-20">
        <h1 className="display text-[clamp(2.125rem,0.9rem+4.2vw,5rem)] leading-none">
          Tell me what you’re building.
        </h1>
      </div>

      <div className="flex flex-col justify-end gap-14 bg-white px-gutter py-16 text-black lg:pt-40 lg:pb-20">
        <section>
          <h2 className="text-title font-semibold">Helpful to include</h2>
          <ul className="mt-4 list-[square] space-y-2 pl-5">
            {helpful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-title font-semibold">Email</h2>
          <p className="mt-3 text-lead break-words select-all">{site.email}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`} on="white">
              Write an email
            </ButtonLink>
            <CopyButton value={site.email} />
          </div>
        </section>

        <dl className="grid gap-4">
          {profiles.map((profile) => (
            <div key={profile.label} className="sm:flex sm:gap-4">
              <dt className="w-24 font-semibold">{profile.label}</dt>
              <dd>
                <a href={profile.href} className="underline decoration-2 underline-offset-4">
                  {profile.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
