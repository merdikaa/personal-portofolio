import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  /** Background the button sits on. */
  on: "black" | "white";
} & Omit<ComponentProps<"a">, "href" | "children">;

const styles = {
  black: {
    solid: "border-white bg-white text-black hover:bg-black hover:text-white",
    outline: "border-white bg-black text-white hover:bg-white hover:text-black",
  },
  white: {
    solid: "border-black bg-black text-white hover:bg-white hover:text-black",
    outline: "border-black bg-white text-black hover:bg-black hover:text-white",
  },
};

/** Hovering swaps outline and fill, the same way the wireframe turns solid. */
export function ButtonLink({ href, children, variant = "solid", on, className = "", ...props }: Props) {
  const classes = `inline-flex min-h-13 items-center justify-center border-2 px-6 py-3 leading-tight font-semibold whitespace-nowrap transition-colors max-[22.5rem]:px-4 duration-150 ${styles[on][variant]} ${className}`;
  // Files in /public and other sites are plain links, not app routes.
  const isRoute = href.startsWith("/") && !href.startsWith("/demos/");

  return isRoute ? (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
