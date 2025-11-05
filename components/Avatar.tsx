"use client";

import { clsx } from "clsx";

export default function Avatar({ name, color, size = 36 }: { name: string; color: string; size?: number }) {
  const initials = (name || "?")
    .split(/\s+/)
    .map((s) => s[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
  const style = { width: size, height: size } as const;
  return (
    <div
      className={clsx(
        "inline-flex items-center justify-center rounded-full text-white font-medium",
        "select-none",
      )}
      style={{ ...style, backgroundColor: color }}
      aria-label={name}
    >
      <span style={{ fontSize: Math.max(12, Math.floor(size / 3)) }}>{initials}</span>
    </div>
  );
}
