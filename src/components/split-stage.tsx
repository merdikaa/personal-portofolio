"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { ModelName } from "@/data/projects";
import { useSplit } from "@/hooks/use-split";
import type { SplitScene } from "@/three/split-scene";
import { SplitHandle } from "./split-handle";

/** Longest the opening sweep waits for the 3D scene on a slow connection. */
const SWEEP_PATIENCE = 1800;

type Props = {
  models: ModelName[];
  /** Accessible name for the handle. */
  label: string;
  /** Start as a full wireframe and sweep the line to the middle once. */
  sweep?: boolean;
  className?: string;
  handleClassName?: string;
  /** Mark an element with data-objects to keep the 3D objects inside it. */
  children?: ReactNode;
};

/** A Three.js scene cut in two by a draggable line. */
export function SplitStage({
  models,
  label,
  sweep = false,
  className = "",
  handleClassName = "",
  children,
}: Props) {
  const initial = sweep ? 1 : 0.5;
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SplitScene | null>(null);
  const splitRef = useRef(initial);
  const sweepPendingRef = useRef(sweep);
  const modelsKey = models.join(",");

  const handleChange = useCallback((value: number) => {
    splitRef.current = value;
    sceneRef.current?.setSplit(value);
  }, []);

  const {
    rootRef,
    handleRef,
    setSplit,
    glideTo,
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerEnd,
  } = useSplit(initial, handleChange);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observers: { disconnect: () => void }[] = [];
    let cancelled = false;

    let sweeping = false;

    const runSweep = () => {
      if (cancelled || sweeping || !sweepPendingRef.current) return;
      sweeping = true;
      const finish = () => {
        sweepPendingRef.current = false;
      };
      if (reducedMotion) {
        setSplit(0.5);
        finish();
      } else {
        glideTo(0.5, 1500, finish);
      }
    };

    const patience = setTimeout(runSweep, SWEEP_PATIENCE);

    // The canvas is created here, not in JSX: a canvas whose context has been
    // released cannot be used again when React re-runs this effect.
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full";
    canvas.setAttribute("aria-hidden", "true");

    import("@/three/split-scene")
      .then(({ createSplitScene }) => {
        if (cancelled) return;
        const scene = createSplitScene({
          canvas,
          models: modelsKey.split(",") as ModelName[],
          split: splitRef.current,
          animate: !reducedMotion,
        });
        sceneRef.current = scene;
        host.append(canvas);

        const area = host.parentElement?.querySelector("[data-objects]") ?? host;
        const resize = new ResizeObserver(() => {
          const outer = host.getBoundingClientRect();
          const inner = area.getBoundingClientRect();
          if (!outer.height) return;
          scene.resize(outer.width, outer.height, {
            top: (inner.top - outer.top) / outer.height,
            bottom: (inner.bottom - outer.top) / outer.height,
          });
        });
        resize.observe(host);
        resize.observe(area);
        const visibility = new IntersectionObserver(([entry]) =>
          entry.isIntersecting ? scene.start() : scene.stop(),
        );
        visibility.observe(host);
        observers.push(resize, visibility);
      })
      .catch(() => {
        // Without WebGL the black and white halves and the text still work.
      })
      .finally(runSweep);

    return () => {
      cancelled = true;
      clearTimeout(patience);
      observers.forEach((observer) => observer.disconnect());
      sceneRef.current?.dispose();
      sceneRef.current = null;
      canvas.remove();
    };
  }, [glideTo, modelsKey, setSplit]);

  const interrupt = () => {
    sweepPendingRef.current = false;
  };

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    sceneRef.current?.setPointer(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
    );
  };

  const dragProps = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      interrupt();
      onPointerDown(event);
    },
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={trackPointer}
      style={{ "--split": `${initial * 100}%` } as CSSProperties}
      className={`isolate overflow-hidden bg-[linear-gradient(90deg,#000_var(--split),#fff_var(--split))] ${className}`}
    >
      <div
        ref={canvasHostRef}
        {...dragProps}
        className="absolute inset-0 cursor-ew-resize touch-pan-y"
      />
      {children}
      <SplitHandle
        ref={handleRef}
        {...dragProps}
        onKeyDown={(event) => {
          interrupt();
          onKeyDown(event);
        }}
        label={label}
        initial={initial}
        className={`inverts ${handleClassName}`}
      />
    </div>
  );
}
