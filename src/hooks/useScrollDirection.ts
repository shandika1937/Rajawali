"use client";

import { useEffect, useState } from "react";

/**
 * Mendeteksi arah scroll (untuk navbar hide/show).
 * true = scrolling down, false = scrolling up.
 */
export function useScrollDirection(threshold = 12, minScroll = 140) {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - lastY) < threshold) {
          ticking = false;
          return;
        }
        if (y > minScroll && y > lastY) setDirection("down");
        else if (y < lastY) setDirection("up");
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, minScroll]);

  return { direction, scrolled };
}
