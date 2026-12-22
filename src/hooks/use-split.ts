"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * State for a line that divides a wireframe (left) from the finished thing
 * (right). The position is written straight to the DOM as --split, so dragging
 * never re-renders React.
 */
export function useSplit(initial: number, onChange?: (value: number) => void) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef(initial);
  const frameRef = useRef(0);
  const draggingRef = useRef(false);

  const setSplit = useCallback(
    (next: number) => {
      const value = clamp(next);
      const percent = Math.round(value * 100);
      valueRef.current = value;
      rootRef.current?.style.setProperty("--split", `${value * 100}%`);
      handleRef.current?.setAttribute("aria-valuenow", String(percent));
      handleRef.current?.setAttribute("aria-valuetext", `${percent}% wireframe`);
      onChange?.(value);
    },
    [onChange],
  );

  const stopGlide = useCallback(() => cancelAnimationFrame(frameRef.current), []);

  const glideTo = useCallback(
    (target: number, duration: number, onDone?: () => void) => {
      stopGlide();
      const from = valueRef.current;
      const started = performance.now();
      const step = (now: number) => {
        const progress = clamp((now - started) / duration);
        setSplit(from + (target - from) * easeInOut(progress));
        if (progress < 1) frameRef.current = requestAnimationFrame(step);
        else onDone?.();
      };
      frameRef.current = requestAnimationFrame(step);
    },
    [setSplit, stopGlide],
  );

  useEffect(() => stopGlide, [stopGlide]);

  const moveTo = useCallback(
    (clientX: number) => {
      const bounds = rootRef.current?.getBoundingClientRect();
      if (bounds?.width) setSplit((clientX - bounds.left) / bounds.width);
    },
    [setSplit],
  );

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return;
      stopGlide();
      draggingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      // A touch may be the start of a scroll, so wait for it to move sideways.
      if (event.pointerType === "mouse") moveTo(event.clientX);
    },
    [moveTo, stopGlide],
  );

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (draggingRef.current) moveTo(event.clientX);
    },
    [moveTo],
  );

  const onPointerEnd = useCallback(() => {
    draggingRef.current = false;
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      const step = event.shiftKey ? 0.1 : 0.02;
      const targets: Record<string, number> = {
        ArrowLeft: valueRef.current - step,
        ArrowDown: valueRef.current - step,
        ArrowRight: valueRef.current + step,
        ArrowUp: valueRef.current + step,
        PageDown: valueRef.current - 0.1,
        PageUp: valueRef.current + 0.1,
        Home: 0,
        End: 1,
      };
      if (!(event.key in targets)) return;
      event.preventDefault();
      stopGlide();
      setSplit(targets[event.key]);
    },
    [setSplit, stopGlide],
  );

  return {
    rootRef,
    handleRef,
    setSplit,
    glideTo,
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerEnd,
  };
}
