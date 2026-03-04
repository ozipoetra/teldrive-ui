import { useEffect, useRef } from "react";

export default function Loader() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.width = "0%";
    bar.style.opacity = "1";
    let progress = 0;
    const interval = setInterval(() => {
      progress = Math.min(progress + Math.random() * 15, 90);
      bar.style.width = `${progress}%`;
    }, 200);
    return () => {
      clearInterval(interval);
      bar.style.width = "100%";
      setTimeout(() => { bar.style.opacity = "0"; }, 300);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        ref={barRef}
        className="h-full bg-primary transition-all duration-200 ease-out"
        style={{ width: "0%", opacity: 1 }}
      />
    </div>
  );
}
