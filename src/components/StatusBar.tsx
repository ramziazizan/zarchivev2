import type { PortfolioView } from "../data/commands";

type StatusBarProps = {
  activeView: PortfolioView;
};

const paths: Record<PortfolioView, string> = {
  help: "~/portfolio/help",
  about: "~/portfolio/about",
  projects: "~/portfolio/projects",
  experience: "~/portfolio/experience",
  game: "~/portfolio/mini-game",
  contact: "~/portfolio/contact",
};

export default function StatusBar({ activeView }: StatusBarProps) {
  return (
    <footer aria-label="Status terminal" className="status-bar">
      <div className="status-left">
        <span className="status-mode">NORMAL</span>
        <span className="status-branch">main*</span>
        <span className="status-path">{paths[activeView]}</span>
      </div>
      <div className="status-right">
        <span>id</span>
        <span>UTF-8</span>
        <span className="status-ready">
          <span aria-hidden="true">●</span> Ready
        </span>
      </div>
    </footer>
  );
}
