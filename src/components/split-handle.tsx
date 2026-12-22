import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"div">, "role" | "children"> & {
  label: string;
  initial: number;
};

/** The round grip on the line. */
export function SplitHandle({ label, initial, className = "", ...props }: Props) {
  const percent = Math.round(initial * 100);
  return (
    <div
      {...props}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={`${percent}% wireframe`}
      className={`absolute left-[clamp(2.25rem,var(--split),calc(100%-2.25rem))] grid size-14 -translate-x-1/2 cursor-ew-resize touch-pan-y place-items-center rounded-full bg-white select-none ${className}`}
    >
      <svg viewBox="0 0 32 16" className="w-8" aria-hidden="true">
        <path
          d="M9 2 3 8l6 6M23 2l6 6-6 6"
          fill="none"
          stroke="#000"
          strokeWidth="2.5"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
}
