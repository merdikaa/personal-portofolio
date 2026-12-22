/** Everything personal lives here. Change it once and every page follows. */
export const site = {
  name: "Galang Merdika",
  role: "Front-end developer",
  location: "Indonesia",
  email: "merdika7code@gmail.com",
  github: "https://github.com/merdikaa",
  linkedin: "https://www.linkedin.com/in/galangmerdika/",
  description:
    "Galang Merdika is a front-end developer in Indonesia who builds responsive websites with clean design and smooth interaction.",
  /** Set NEXT_PUBLIC_SITE_URL if the site moves to another domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://merdika.vercel.app").replace(/\/$/, ""),
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
