import { useState, useEffect } from "react";

type Breakpoints = Record<string, number>;

function getBreakpoint(breakpoints: Breakpoints, width: number): string {
  const sorted = Object.entries(breakpoints).sort(([, a], [, b]) => b - a);
  for (const [key, value] of sorted) {
    if (width >= value) return key;
  }
  return Object.keys(breakpoints)[0];
}

export default function useBreakpoint(breakpoints: Breakpoints) {
  const [breakpoint, setBreakpoint] = useState(() =>
    getBreakpoint(breakpoints, window.innerWidth),
  );

  useEffect(() => {
    const handleResize = () => {
      setBreakpoint(getBreakpoint(breakpoints, window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoints]);

  return { breakpoint };
}
