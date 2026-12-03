import Image from "next/image";
import { contactData, contactPlaceholder } from "../data/contact";
import { experiences, experiencePlaceholder } from "../data/experience";
import { profileData } from "../data/profile";
import { projects, projectsPlaceholder } from "../data/projects";
import type { PortfolioView } from "../data/commands";
import Game from "./Game";

type CommandOutputProps = {
  command: PortfolioView;
  onRunCommand: (command: string) => void;
};

const ramziAscii = `██████╗  █████╗ ███╗   ███╗███████╗██╗
██╔══██╗██╔══██╗████╗ ████║╚══███╔╝██║
██████╔╝███████║██╔████╔██║  ███╔╝ ██║
██╔══██╗██╔══██║██║╚██╔╝██║ ███╔╝  ██║
██║  ██║██║  ██║██║ ╚═╝ ██║███████╗██║
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚═╝`;

const availableCommands = [
  {
    command: "about",
    aliases: "whoami, fastfetch",
    description: "Profil lengkap, pendidikan, dan tech stack utama.",
  },
  {
    command: "projects",
    aliases: "ls projects",
    description: "Katalog proyek web & mobile beserta source code.",
  },
  {
    command: "experience",
    aliases: "org, gallery",
    description: "Pengalaman kerja, proyek, dan kegiatan.",
  },
  {
    command: "game",
    aliases: "play guess",
    description: "Mini game interaktif: Tebak Angka (1 - 100).",
  },
  {
    command: "contact",
    aliases: "socials",
    description: "Email, sosial media, dan unduh CV (PDF).",
  },
  {
    command: "clear",
    aliases: "cls",
    description: "Bersihkan riwayat layar terminal.",
  },
];

function Fastfetch() {
  const rows = [
    ["name", profileData.name],
    ["role", profileData.role],
    ["edu", profileData.education],
    ["status", profileData.status],
    ["stack", profileData.stack],
    ["editor & os", profileData.editorAndOs],
  ];

  return (
    <div className="fastfetch">
      <pre aria-label="RAMZI" className="ramzi-ascii">
        {ramziAscii}
      </pre>
      <div className="fastfetch-details">
        <h2>On portfolio</h2>
        <dl>
          {rows.map(([label, value]) => (
            <div className="fastfetch-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function HelpOutput({ onRunCommand }: CommandOutputProps) {
  return (
    <>
      <Fastfetch />
      <p className="welcome-copy">
        Selamat datang di terminal interaktif saya. Ketik perintah di bawah atau
        klik menu cepat di bar atas untuk menjelajahi proyek, pengalaman,
        hingga mencoba mini game.
      </p>
      <section aria-labelledby="usage-heading" className="help-section">
        <h2 className="section-heading" id="usage-heading">
          # QUICK USAGE GUIDE
        </h2>
        <ul className="usage-list">
          <li>
            [Mode Klik] Klik tab menu di bar atas atau klik langsung nama
            perintah pada daftar di bawah.
          </li>
          <li>
            [Mode CLI] Ketik perintah + <code>Enter</code>. Gunakan{" "}
            <code>Tab</code> untuk autocomplete &amp; <code>↑/↓</code> untuk
            riwayat.
          </li>
        </ul>
      </section>
      <section aria-labelledby="commands-heading" className="help-section">
        <div className="commands-heading-row">
          <h2 className="section-heading" id="commands-heading">
            AVAILABLE COMMANDS
          </h2>
          <span className="click-hint">Klik untuk eksekusi</span>
        </div>
        <ul className="command-list">
          {availableCommands.map((item) => (
            <li key={item.command}>
              <button
                className="command-link"
                onClick={() => onRunCommand(item.command)}
                type="button"
              >
                <span className="command-name">$ {item.command}</span>
                <span className="command-alias">(alias: {item.aliases})</span>
                <span className="command-description">{item.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function AboutOutput() {
  return (
    <>
      <Fastfetch />
      <section aria-labelledby="about-heading" className="detail-section">
        <h2 className="section-heading" id="about-heading">
          PROFIL LENGKAP
        </h2>
        <p>{profileData.biography}</p>
      </section>
    </>
  );
}

function ProjectsOutput() {
  return (
    <section aria-labelledby="projects-heading" className="detail-section">
      <h2 className="section-heading" id="projects-heading">
        KATALOG PROYEK
      </h2>
      {projects.length === 0 ? (
        <p className="placeholder-copy">{projectsPlaceholder}</p>
      ) : (
        <ul className="project-list">
          {projects.map((project) => (
            <li className="project-entry" key={project.name}>
              <div className="project-title">
                <span className="project-number">{project.number}</span>
                <h3>{project.name}</h3>
                <span className="project-type">{project.type}</span>
              </div>
              <p>{project.description}</p>
              <p>
                <span className="field-label">stack</span> {project.stack}
              </p>
              <ul aria-label={`${project.name} technologies`} className="project-tags">
                {project.technology.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              {project.screenshots.length > 0 ? (
                <div className="project-gallery">
                  {project.screenshots.map((screenshot) => (
                    <figure key={screenshot.src}>
                      <Image
                        alt={screenshot.alt}
                        height={screenshot.height}
                        sizes="(max-width: 760px) 85vw, 320px"
                        src={screenshot.src}
                        width={screenshot.width}
                      />
                      <figcaption>{screenshot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  source code
                </a>
              ) : null}
              {project.demoUrl ? (
                <a href={project.demoUrl} rel="noreferrer" target="_blank">
                  live demo
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ExperienceOutput() {
  return (
    <section aria-labelledby="experience-heading" className="detail-section">
      <h2 className="section-heading" id="experience-heading">
        PENGALAMAN
      </h2>
      {experiences.length === 0 ? (
        <p className="placeholder-copy">{experiencePlaceholder}</p>
      ) : (
        <ul className="experience-list">
          {experiences.map((entry) => (
            <li className="experience-entry" key={`${entry.organization}-${entry.role}`}>
              <div className="experience-title">
                <h3>{entry.role}</h3>
                <span>{entry.period}</span>
              </div>
              <p className="field-label">{entry.organization}</p>
              <p className="experience-location">{entry.location}</p>
              <p>{entry.description}</p>
              {entry.highlights?.length ? (
                <ul>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ContactOutput() {
  return (
    <section aria-labelledby="contact-heading" className="detail-section">
      <h2 className="section-heading" id="contact-heading">
        KONTAK
      </h2>
      {contactData.email || contactData.socials.length > 0 || contactData.cvPdf ? (
        <div className="contact-list">
          {contactData.email ? (
            <p>
              <span className="field-label">email</span>{" "}
              <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
            </p>
          ) : null}
          {contactData.socials.map((social) => (
            <p key={social.label}>
              <span className="field-label">{social.label}</span>{" "}
              <a href={social.href} rel="noreferrer" target="_blank">
                {social.href}
              </a>
            </p>
          ))}
          {contactData.cvPdf ? (
            <p>
              <a className="action-link" download href={contactData.cvPdf}>
                Unduh CV (PDF)
              </a>
            </p>
          ) : null}
        </div>
      ) : (
        <p className="placeholder-copy">{contactPlaceholder}</p>
      )}
    </section>
  );
}

export default function CommandOutput({
  command,
  onRunCommand,
}: CommandOutputProps) {
  switch (command) {
    case "help":
      return <HelpOutput command={command} onRunCommand={onRunCommand} />;
    case "about":
      return <AboutOutput />;
    case "projects":
      return <ProjectsOutput />;
    case "experience":
      return <ExperienceOutput />;
    case "game":
      return <Game />;
    case "contact":
      return <ContactOutput />;
    default:
      return null;
  }
}
