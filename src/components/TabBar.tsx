"use client";

import { useRef, type KeyboardEvent } from "react";
import { tabs, type PortfolioView } from "../data/commands";

type TabBarProps = {
  activeView: PortfolioView;
  onSelect: (command: PortfolioView) => void;
};

export default function TabBar({ activeView, onSelect }: TabBarProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const tab = tabs[nextIndex];
    onSelect(tab.command);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      aria-label="Tab terminal"
      className="tab-bar"
      role="tablist"
    >
      {tabs.map((tab, index) => (
        <button
          aria-selected={activeView === tab.command}
          className={`tab-item${activeView === tab.command ? " is-active" : ""}`}
          key={tab.label}
          onClick={() => onSelect(tab.command)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          ref={(element) => {
            tabRefs.current[index] = element;
          }}
          role="tab"
          tabIndex={activeView === tab.command ? 0 : -1}
          type="button"
        >
          [{tab.label}]
        </button>
      ))}
    </div>
  );
}
