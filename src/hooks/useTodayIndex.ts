"use client";

import { useEffect, useState } from "react";

/**
 * Indeks hari sekolah hari ini (0 = Senin ... 5 = Sabtu),
 * null jika Minggu. Dihitung setelah mount untuk menghindari
 * mismatch hidrasi SSR vs client.
 */
export function useTodayIndex(): number | null {
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    const jsDay = new Date().getDay(); // 0 = Minggu
    const i = (jsDay + 6) % 7; // 0 = Senin
    setIdx(i >= 6 ? null : i);
  }, []);

  return idx;
}
