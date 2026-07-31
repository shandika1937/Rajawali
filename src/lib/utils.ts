import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Gulir halus ke elemen dengan id (memakai Lenis jika tersedia). */
export function scrollToId(id: string) {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (target: string | number | HTMLElement, opts?: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(`#${id}`, { offset: -72, duration: 1.4 });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function formatDateLong(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDayName(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(date);
}
