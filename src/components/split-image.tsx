"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { useSplit } from "@/hooks/use-split";
import { SplitHandle } from "./split-handle";

type Props = {
  image: Project["image"];
  name: string;
  sizes: string;
  /** Load straight away instead of when scrolled near. */
  eager?: boolean;
  className?: string;
};

/** A project's page as a wireframe and as built, with a line to drag between. */
export function SplitImage({ image, name, sizes, eager = false, className = "" }: Props) {
  const { rootRef, handleRef, onKeyDown, onPointerDown, onPointerMove, onPointerEnd } =
    useSplit(0.5);
  const drag = {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
  };
  const loading = eager ? "eager" : "lazy";

  return (
    <div
      ref={rootRef}
      style={{ "--split": "50%" } as CSSProperties}
      className={`relative isolate aspect-[16/10] overflow-hidden bg-black outline-2 outline-current ${className}`}
    >
      <div {...drag} className="absolute inset-0 cursor-ew-resize touch-pan-y">
        <Image
          src={image.wireframe}
          alt=""
          fill
          sizes={sizes}
          loading={loading}
          draggable={false}
          className="object-cover clip-wireframe"
        />
        <Image
          src={image.finished}
          alt={image.alt}
          fill
          sizes={sizes}
          loading={loading}
          draggable={false}
          className="object-cover clip-finished"
        />
        <div className="absolute inset-y-0 left-[var(--split)] w-0.5 -translate-x-1/2 bg-white" />
      </div>
      <SplitHandle
        ref={handleRef}
        {...drag}
        onKeyDown={onKeyDown}
        label={`Compare the wireframe of ${name} with the finished page`}
        initial={0.5}
        className="bottom-6 border-2 border-black"
      />
    </div>
  );
}
