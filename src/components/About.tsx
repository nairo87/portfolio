import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_INFO } from "../config/portfolioData";

export const About: React.FC = () => {
  const name = PORTFOLIO_INFO.personal.name;

  const scrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <div className="story-hero">
      <div className="story-hero-copy">
        <p className="story-eyebrow">
          DEVELOPPEUR WEB JUNIOR <span aria-hidden="true">·</span> LIMOGES
        </p>
        <h1 id="story-hero-heading">
          Je concois des projets
          <br className="story-hero-line-break" /> de l'idée
          <br className="story-hero-line-break" /> au deploiement.
        </h1>
      </div>

      <aside className="story-hero-card" aria-label="Start a project conversation">
        <p className="story-hero-card-kicker">Vous avez un projet ?</p>
        <p className="story-hero-card-copy">
          Application web, site vitrine, application mobile ? Je peux vous aider.
        </p>
        <a
          className="story-hero-card-action"
          href="#contact"
          onClick={(event) => scrollTo(event, "contact")}
        >
          Contactez-moi <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </aside>

      <a
        className="story-hero-work-link"
        href="#projects"
        onClick={(event) => scrollTo(event, "projects")}
        aria-label={`Explore selected work by ${name}`}
      >
        Découvrez mon travail <ArrowDown size={17} aria-hidden="true" />
      </a>
    </div>
  );
};
