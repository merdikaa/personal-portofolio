"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const sounds = "/demos/drum-bass/sounds";
const pads = [
  { key: "w", name: "Tom 1", src: `${sounds}/tom-1.mp3` },
  { key: "a", name: "Tom 2", src: `${sounds}/tom-2.mp3` },
  { key: "s", name: "Tom 3", src: `${sounds}/tom-3.mp3` },
  { key: "d", name: "Tom 4", src: `${sounds}/tom-4.mp3` },
  { key: "j", name: "Snare", src: `${sounds}/snare.mp3` },
  { key: "k", name: "Crash", src: `${sounds}/crash.mp3` },
  { key: "l", name: "Kick", src: `${sounds}/kick-bass.mp3` },
];

/** The Drum Bass kit, playable on this page with its original sounds. */
export function DrumPads() {
  const audioRef = useRef(new Map<string, HTMLAudioElement>());
  const timersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const [struck, setStruck] = useState<ReadonlySet<string>>(new Set());

  const strike = useCallback((key: string) => {
    const source = audioRef.current.get(key);
    if (!source) return;
    // A fresh copy per hit lets fast repeats overlap instead of cutting off.
    const hit = source.cloneNode() as HTMLAudioElement;
    hit.play().catch(() => {
      // The browser blocked or could not load the sound; the pad still flashes.
    });

    setStruck((current) => new Set(current).add(key));
    clearTimeout(timersRef.current.get(key));
    timersRef.current.set(
      key,
      setTimeout(() => {
        setStruck((current) => {
          const next = new Set(current);
          next.delete(key);
          return next;
        });
      }, 120),
    );
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    const timers = timersRef.current;
    for (const pad of pads) {
      const element = new Audio(pad.src);
      element.preload = "auto";
      audio.set(pad.key, element);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      strike(event.key.toLowerCase());
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
      audio.clear();
      setStruck(new Set());
    };
  }, [strike]);

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
      {pads.map((pad) => (
        <li key={pad.key} className="group max-sm:last:col-span-2">
          <button
            type="button"
            data-struck={struck.has(pad.key) || undefined}
            onPointerDown={(event) => {
              if (event.button === 0) strike(pad.key);
            }}
            onClick={(event) => {
              // Enter and Space arrive as clicks with no pointer behind them.
              if (event.detail === 0) strike(pad.key);
            }}
            className="flex aspect-square w-full cursor-pointer touch-manipulation flex-col justify-between border-2 border-white bg-black p-4 text-left text-white select-none data-struck:bg-white data-struck:text-black max-sm:aspect-[3/2] max-sm:group-last:aspect-[3/1]"
          >
            <kbd className="display font-sans text-5xl leading-none">{pad.key.toUpperCase()}</kbd>
            <span className="text-base font-semibold">{pad.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
