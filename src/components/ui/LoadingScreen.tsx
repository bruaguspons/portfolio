"use client";

import { useEffect, useRef } from "react";
import { assetUrl } from "@/lib/site";

const MIN_DISPLAY_MS = 300;
const FADE_DURATION_MS = 600;

const LoadingScreen = (): React.ReactNode => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const hide = (): void => {
      el.dataset.state = "done";
      timers.push(setTimeout(() => {
        el.style.display = "none";
      }, reducedMotion ? 0 : FADE_DURATION_MS));
    };

    const hideAfterMinimum = (): void => {
      timers.push(setTimeout(hide, MIN_DISPLAY_MS));
    };

    if (document.readyState === "complete") {
      hideAfterMinimum();
    } else {
      window.addEventListener("load", hideAfterMinimum, { once: true });
    }

    return (): void => {
      window.removeEventListener("load", hideAfterMinimum);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="loading-screen fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundImage: `url('${assetUrl("noisy.webp")}'), radial-gradient(ellipse 90% 65% at 50% 50%, #0d2535 0%, #030b10 68%)` }}
    >
      <div className="loading-spinner" />
    </div>
  );
};

export default LoadingScreen;
