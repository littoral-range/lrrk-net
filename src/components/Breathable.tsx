"use client";

import { useEffect, useMemo, useRef } from "react";
import { registerBreath } from "./breath-engine";

export function Breathable({
  children,
  amp = 1,
  seed,
  className = ""
}: {
  children: React.ReactNode;
  amp?: number;
  seed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const resolvedSeed = useMemo(() => seed ?? Math.floor(Math.random() * 10000), [seed]);

  useEffect(() => {
    if (!ref.current) return;
    return registerBreath(ref.current, resolvedSeed, amp);
  }, [resolvedSeed, amp]);

  return (
    <div ref={ref} className={`breathable ${className}`}>
      {children}
    </div>
  );
}
