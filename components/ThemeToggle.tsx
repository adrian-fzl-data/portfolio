"use client";

import { ContrastIcon } from "./icons";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const dark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="grid size-11 place-items-center transition-transform duration-500 hover:rotate-180"
      style={{ transitionTimingFunction: "var(--ease)" }}
    >
      <ContrastIcon className="size-[1.15rem]" />
    </button>
  );
}
