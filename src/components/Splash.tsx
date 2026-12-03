"use client";

import { useEffect, useState } from "react";

type SplashProps = {
  onComplete: () => void;
};

export default function Splash({ onComplete }: SplashProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      const completion = window.setTimeout(onComplete, 0);
      return () => window.clearTimeout(completion);
    }

    let value = 0;
    let completion = 0;
    const interval = window.setInterval(() => {
      value = Math.min(value + 5, 100);
      setProgress(value);

      if (value === 100) {
        window.clearInterval(interval);
        completion = window.setTimeout(onComplete, 220);
      }
    }, 52);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(completion);
    };
  }, [onComplete]);

  const eaten = Math.floor((progress / 100) * 8);
  const progressBar = `[${String(progress).padStart(2, " ")}%]${"  ".repeat(eaten)}ᗧ${" ·".repeat(8 - eaten)}`;

  return (
    <button
      aria-label="Klik di mana saja untuk melewati splash screen"
      className="splash-screen"
      onClick={onComplete}
      type="button"
    >
      <span className="splash-window-title">ramzi@portfolio — pacman init</span>
      <span className="splash-log">:: Menyinkronkan basis data paket portofolio...</span>
      <span className="splash-download">mengunduh ramzi-core.pkg.tar.zst...</span>
      <span
        aria-label={`Progress ${progress}%`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progress}
        className="splash-progress"
        role="progressbar"
      >
        {progressBar}
      </span>
      <span className="splash-skip">
        Klik di mana saja untuk melewati splash screen
      </span>
    </button>
  );
}
