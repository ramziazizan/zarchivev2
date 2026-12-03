export type PortfolioView =
  | "help"
  | "about"
  | "projects"
  | "experience"
  | "game"
  | "contact";

export type TabItem = {
  label: string;
  command: PortfolioView;
};

export const tabs: TabItem[] = [
  { label: "help", command: "help" },
  { label: "about", command: "about" },
  { label: "projects", command: "projects" },
  { label: "experience", command: "experience" },
  { label: "mini-game", command: "game" },
  { label: "contact", command: "contact" },
];

export const commandNames = [
  "help",
  "about",
  "projects",
  "experience",
  "org",
  "game",
  "contact",
  "clear",
  "whoami",
  "fastfetch",
  "ls projects",
  "gallery",
  "play guess",
  "socials",
  "cls",
];

export const aliases: Record<string, PortfolioView | "clear"> = {
  whoami: "about",
  fastfetch: "about",
  "ls projects": "projects",
  org: "experience",
  gallery: "experience",
  "play guess": "game",
  socials: "contact",
  cls: "clear",
};
