"use client";

import { useEffect } from "react";
import { startBreathLoop } from "./breath-engine";

export function BreathProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => startBreathLoop(), []);
  return <>{children}</>;
}
