"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { aliases, commandNames, tabs, type PortfolioView } from "../data/commands";
import CommandOutput from "./CommandOutput";
import Splash from "./Splash";
import StatusBar from "./StatusBar";
import TabBar from "./TabBar";

type OutputEntry = {
  id: number;
  command: string;
  view: PortfolioView | null;
  time: string;
  error?: string;
};

type Theme = "dark" | "light";
const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getStoredTheme(): Theme {
  return window.localStorage.getItem("portfolio-theme") === "light"
    ? "light"
    : "dark";
}

function getServerTheme(): Theme {
  return "dark";
}

const viewPaths: Record<PortfolioView, string> = {
  help: "~/help",
  about: "~/about",
  projects: "~/projects",
  experience: "~/experience",
  game: "~/mini-game",
  contact: "~/contact",
};

function getTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes(),
  ).padStart(2, "0")}`;
}

function getShortDate() {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, "0")}/${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}/${String(now.getFullYear()).slice(-2)}`;
}

function commonPrefix(values: string[]) {
  if (values.length === 0) {
    return "";
  }
  let prefix = values[0];
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix) && prefix.length > 0) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
}

export default function Terminal() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [loadingView, setLoadingView] = useState<PortfolioView | null>(null);
  const [activeView, setActiveView] = useState<PortfolioView>("help");
  const [outputs, setOutputs] = useState<OutputEntry[]>([
    { id: 0, command: "help", view: "help", time: "" },
  ]);
  const [input, setInput] = useState("");
  const [clock, setClock] = useState("--:--");
  const [date, setDate] = useState("--/--/--");
  const [year, setYear] = useState("--");
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getStoredTheme,
    getServerTheme,
  );
  const [clockReady, setClockReady] = useState(false);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const resetScrollOnTabChange = useRef(false);
  const commandHistory = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const historyDraft = useRef("");

  useEffect(() => {
    const updateClock = () => {
      setClock(getTime());
      setDate(getShortDate());
      setYear(String(new Date().getFullYear()));
      setClockReady(true);
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!splashVisible) {
      inputRef.current?.focus();
    }
  }, [splashVisible]);

  useEffect(() => {
    if (resetScrollOnTabChange.current) {
      resetScrollOnTabChange.current = false;
      outputRef.current?.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeView, outputs]);

  const finishSplash = useCallback(() => {
    setSplashVisible(false);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    window.dispatchEvent(new Event(themeChangeEvent));
  }, [theme]);

  const finishNavigation = useCallback(() => {
    if (!loadingView) {
      return;
    }

    const view = loadingView;
    setActiveView(view);
    setOutputs((current) =>
      current.some((entry) => entry.view === view)
        ? current
        : [
            ...current,
            {
              id: nextId.current++,
              command: view,
              view,
              time: getTime(),
            },
          ],
    );
    setLoadingView(null);
    inputRef.current?.focus();
  }, [loadingView]);

  const executeCommand = useCallback(
    (rawCommand: string) => {
      const command = rawCommand.trim().replace(/\s+/g, " ");
      if (!command) {
        return;
      }

      commandHistory.current =
        commandHistory.current.at(-1) === command
          ? commandHistory.current
          : [...commandHistory.current, command];
      historyIndex.current = -1;
      historyDraft.current = "";
      setInput("");

      const normalized = command.toLowerCase();
      const resolved = aliases[normalized] ?? normalized;

      if (resolved === "clear") {
        setOutputs([]);
        inputRef.current?.focus();
        return;
      }

      const selectedTab = tabs.find((tab) => tab.command === resolved);
      const isView = selectedTab !== undefined;
      const view = isView ? (resolved as PortfolioView) : null;
      const entry: OutputEntry = {
        id: nextId.current++,
        command,
        view,
        time: getTime(),
        ...(isView ? {} : { error: `command not found: ${command}` }),
      };

      if (view) {
        setActiveView(view);
      }
      setOutputs((current) => {
        if (!view) {
          return [...current, entry];
        }

        const existingIndex = current.findIndex(
          (existing) => existing.view === view,
        );
        if (existingIndex === -1) {
          return [...current, entry];
        }

        return current.map((existing, index) =>
          index === existingIndex ? { ...entry, id: existing.id } : existing,
        );
      });
      inputRef.current?.focus();
    },
    [],
  );

  const selectTab = useCallback((view: PortfolioView) => {
    if (view !== activeView && loadingView === null) {
      resetScrollOnTabChange.current = true;
      setLoadingView(view);
    }
  }, [activeView, loadingView]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    executeCommand(input);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab") {
      event.preventDefault();
      const prefix = input.trimStart().toLowerCase();
      const matches = commandNames.filter((name) =>
        name.startsWith(prefix),
      );
      if (matches.length === 1) {
        setInput(`${matches[0]} `);
      } else if (matches.length > 1) {
        const completion = commonPrefix(matches);
        if (completion.length > prefix.length) {
          setInput(completion);
        }
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (commandHistory.current.length === 0) {
        return;
      }
      if (historyIndex.current === -1) {
        historyDraft.current = input;
        historyIndex.current = commandHistory.current.length - 1;
      } else {
        historyIndex.current = Math.max(0, historyIndex.current - 1);
      }
      setInput(commandHistory.current[historyIndex.current]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex.current === -1) {
        return;
      }
      if (historyIndex.current >= commandHistory.current.length - 1) {
        historyIndex.current = -1;
        setInput(historyDraft.current);
      } else {
        historyIndex.current += 1;
        setInput(commandHistory.current[historyIndex.current]);
      }
    }
  }

  const headerPath = viewPaths[activeView];

  return (
    <main className="terminal-shell">
      {splashVisible ? <Splash onComplete={finishSplash} /> : null}
      {loadingView ? (
        <Splash mode="navigation" onComplete={finishNavigation} />
      ) : null}
      <div className="terminal-window">
        <header className="window-header">
          <div aria-hidden="true" className="window-controls">
            <span />
            <span />
            <span />
          </div>
          <h1>ramzi@portfolio: {headerPath}</h1>
          <div className="window-header-actions">
            <time aria-label="Tanggal hari ini" className="window-header-date">
              {clockReady ? date : "--/--/--"}
            </time>
            <button
              aria-label={
                theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={theme === "light"}
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === "dark" ? "Mode terang" : "Mode gelap"}
              type="button"
            >
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                {theme === "dark" ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                  </>
                ) : (
                  <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
                )}
              </svg>
            </button>
          </div>
        </header>

        <TabBar activeView={activeView} onSelect={selectTab} />

        <aside className="display-note">
          <span className="display-note-label">[CATATAN TAMPILAN]</span>
          <p>
            Situs ini dirancang dengan pengalaman terminal/CLI dan tata letak
            multi kolom lebih nyaman dan optimal dibuka lewat laptop/desktop
            dibandingkan HP.
          </p>
        </aside>

        <div
          aria-label="Riwayat output terminal"
          className="terminal-output"
          ref={outputRef}
          role="log"
        >
          {outputs
            .filter((entry) => !entry.view || entry.view === activeView)
            .map((entry) => (
            <article className="output-entry" key={entry.id}>
              <div className="command-line">
                <span>
                  visitor@portfolio:~$ {entry.command}
                </span>
                <time dateTime={entry.time || undefined}>
                  {entry.time || clock}
                </time>
              </div>
              {entry.error ? (
                <p className="error-output">{entry.error}</p>
              ) : entry.view ? (
                <div className="command-content">
                  <CommandOutput
                    command={entry.view}
                    onRunCommand={executeCommand}
                  />
                </div>
              ) : null}
            </article>
            ))}
        </div>

        <form className="terminal-prompt" onSubmit={handleSubmit}>
          <label className="prompt-label" htmlFor="terminal-input">
            visitor@portfolio:~$
          </label>
          <input
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Masukkan perintah terminal"
            id="terminal-input"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleInputKeyDown}
            ref={inputRef}
            spellCheck={false}
            type="text"
            value={input}
          />
          <span aria-live="off" className="prompt-clock">
            {clockReady ? clock : "--:--"}
          </span>
        </form>

        <StatusBar activeView={activeView} />
      </div>
      <footer className="site-footer">
        <div className="footer-brand">
          <Image alt="" height={26} src="/icon.svg" width={26} />
          <span className="footer-name">Ramzi Azizan</span>
          <span className="footer-year">© {year}</span>
        </div>
        <span className="footer-credit">Crafted with curiosity &amp; Code</span>
      </footer>
    </main>
  );
}
