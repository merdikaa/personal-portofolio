"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

const labels: Record<Status, string> = {
  idle: "Copy address",
  copied: "Copied",
  failed: "Couldn’t copy. Select the address instead.",
};

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-13 min-w-40 cursor-pointer items-center justify-center border-2 border-black bg-white px-6 py-3 leading-tight font-semibold text-black transition-colors duration-150 hover:bg-black hover:text-white"
    >
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
