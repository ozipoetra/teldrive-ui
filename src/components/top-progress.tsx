import { useIsFetching } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";
import { memo, useEffect, useRef } from "react";

export const TopLoader = memo(() => {
  const barRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef(0);

  const [status, pathname] = useRouterState({ select: (s) => [s.status, s.location.pathname] });
  const loadingQueriesCount = useIsFetching({
    predicate: (query) => !query.state.dataUpdatedAt,
    fetchStatus: "fetching",
  });

  const start = () => {
    const bar = barRef.current;
    if (!bar || intervalRef.current) return;
    progressRef.current = 0;
    bar.style.opacity = "1";
    bar.style.width = "0%";
    intervalRef.current = setInterval(() => {
      progressRef.current = Math.min(progressRef.current + Math.random() * 10, 90);
      if (bar) bar.style.width = `${progressRef.current}%`;
    }, 200);
  };

  const complete = () => {
    const bar = barRef.current;
    if (!bar) return;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    bar.style.width = "100%";
    setTimeout(() => { if (bar) bar.style.opacity = "0"; }, 300);
  };

  useEffect(() => {
    if (pathname?.startsWith("/search") || pathname?.startsWith("/settings")) return;
    if (status === "pending" && loadingQueriesCount > 0) start();
    if (status === "idle") complete();
  }, [loadingQueriesCount, status, pathname]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        ref={barRef}
        className="h-full bg-primary transition-all duration-200 ease-out"
        style={{ width: "0%", opacity: 0 }}
      />
    </div>
  );
});
