"use client";

import { useEffect, useState } from "react";
import { PRO_EVENT, isProActive } from "./license";

/** Returns true when Pro has been activated on this browser. Safe during SSR (returns false). */
export function usePro(): boolean {
  const [pro, setPro] = useState(false);

  useEffect(() => {
    const update = () => setPro(isProActive());
    update();
    window.addEventListener(PRO_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(PRO_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return pro;
}
