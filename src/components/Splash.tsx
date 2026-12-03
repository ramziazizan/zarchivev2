"use client";

import { useEffect, useState } from "react";

type SplashProps = {
  onComplete: () => void;
  mode?: "boot" | "navigation";
};

const PROGRESS_INTERVAL_MS = 65;
const COMPLETION_DELAY_MS = 180;

export default function Splash({
  onComplete,
  mode = "boot",
}: SplashProps) {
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
        completion = window.setTimeout(onComplete, COMPLETION_DELAY_MS);
      }
    }, PROGRESS_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(completion);
    };
  }, [mode, onComplete]);

  const eaten = Math.floor((progress / 100) * 8);
  const progressBar = `[${String(progress).padStart(2, " ")}%]${"  ".repeat(eaten)}ᗧ${" ·".repeat(8 - eaten)}`;

  if (mode === "navigation") {
    return (
      <div
        aria-label="Memuat halaman"
        aria-live="polite"
        className="splash-screen splash-screen--navigation"
        role="status"
      >
        <span className="splash-window-title">ramzi@portfolio — page switch</span>
        <span className="splash-log">:: Menyiapkan halaman portofolio...</span>
        <span className="splash-download">memuat ramzi-core.pkg.tar.zst...</span>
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
      </div>
    );
  }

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
