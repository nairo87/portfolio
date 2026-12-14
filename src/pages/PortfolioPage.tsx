import React, { useState } from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { Header } from "../components/shared/Header";
import { ProjectsGrid } from "../components/ProjectsGrid";
import { ContactForm } from "../components/ContactForm";
import { Footer } from "../components/shared/Footer";
import { PORTFOLIO_INFO } from "../config/portfolioData";
import { About } from "../components/About";
import type { Project } from "../types/portfolio";
import { ProjectModal } from "../components/ProjectModal";
import { ScrollProgressBar } from "../components/shared/ScrollProgressBar";
import { ScrollToTop } from "../components/shared/ScrollToTop";
import { useScrollDrift } from "../hooks/useScrollDrift";

const CORE_SKILL_GROUPS = ["Frontend", "Backend", "Infrastructure & DevOps"];

const getFeaturedGridLayout = (count: number) => {
  const layouts: Record<number, string> = {
    1: "single",
    2: "pair",
    3: "trio",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
  };

  return layouts[count] ?? "many";
};

const PortfolioPage: React.FC = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showCLI, setShowCLI] = useState(false);
  useScrollDrift();
  const projects = PORTFOLIO_INFO.projects ?? [];
  const clientWork = PORTFOLIO_INFO.clientWork;
  const clientProjects = clientWork?.projects ?? [];
  const projectDisplay = PORTFOLIO_INFO.projectDisplay;
  const configuredFeaturedCount = projectDisplay?.featuredCount ?? 3;
  const featuredCount = Number.isFinite(configuredFeaturedCount)
    ? Math.max(0, Math.floor(configuredFeaturedCount))
    : 3;
  const featuredProjects = projects.slice(0, featuredCount);
  const otherProjects = projects.slice(featuredCount);
  const featuredGridLayout = getFeaturedGridLayout(featuredProjects.length);
  const coreSkills = (PORTFOLIO_INFO.skills ?? []).filter((group) =>
    CORE_SKILL_GROUPS.includes(group.title ?? "Other"),
  );
  const otherSkills = (PORTFOLIO_INFO.skills ?? []).filter(
    (group) => !CORE_SKILL_GROUPS.includes(group.title ?? "Other"),
  );
  const currentRole = PORTFOLIO_INFO.experience?.find(
    (role) => role.id === "unisys-senior-2025",
  );
  const contact = PORTFOLIO_INFO.personal.contact;
  const email = contact?.email ?? "satyasubudhi089@gmail.com";

  return (
    <ThemeProvider>
      <div className="wabi-portfolio">
        <ScrollProgressBar />
        <Header
          links={[
            { href: "#about", label: "Qui je suis ?" },
            { href: "#projects", label: "Mon travail" },
            { href: "#contact", label: "Contact" },
          ]}
        />

        <section
          id="about"
          className="story-hero-section"
          aria-labelledby="story-hero-heading"
        >
          <div className="story-page-width">
            <About />
          </div>
        </section>

        <main className="story-page-width story-main">
          <section id="projects" className="story-section story-work-section">
            <div className="story-work-layout">
              <div className="story-section-heading">
                <p className="story-eyebrow">01 / SELECTED WORK</p>
                <h2>
                  {projectDisplay?.heading ?? "Selected work, made with intention."}
                </h2>
                <p>
                  {projectDisplay?.intro ??
                    "A few product builds where complex ideas became useful, reliable, and a little more human."}
                </p>
              </div>

              {featuredProjects?.length > 0 && (
                <div
                  id="featured-projects"
                  className={`story-work-grid story-work-grid--${featuredGridLayout}`}
                  data-project-count={featuredProjects.length}
                >
                  <ProjectsGrid projects={featuredProjects} onOpen={setSelected} />
                </div>
              )}
            </div>

            {otherProjects.length > 0 && (
              <details className="story-more-work">
                <summary>
                  <span>More projects ({otherProjects.length})</span>
                  <span aria-hidden="true">＋</span>
                </summary>
                <div className="story-work-grid story-work-grid--more">
                  <ProjectsGrid projects={otherProjects} onOpen={setSelected} />
                </div>
              </details>
            )}
          </section>

          {clientProjects.length > 0 && (
            <section id="client-work" className="story-section story-client-section" aria-labelledby="client-work-heading">
              <div className="story-section-heading story-client-heading">
                <p className="story-eyebrow">CLIENT WORK</p>
                <h2 id="client-work-heading">{clientWork?.heading ?? "Made together, for the real world."}</h2>
              </div>
              <div className="story-client-list">
                {clientProjects.map((project, index) => (
                  <article className={`story-client-card${project.artwork ? " story-client-card--artwork" : ""}`} key={project.id ?? `${project.title}-${index}`}>
                    {(project.artwork || project.image) && (
                      <div className={`story-client-preview${project.artwork ? " story-client-preview--artwork" : ""}`}>
                        <img src={project.artwork ?? project.image} alt={project.artwork ? `Illustration of ${project.title}` : (project.imageAlt ?? `${project.title} website preview`)} loading="lazy" />
                      </div>
                    )}
                    <div className="story-client-copy">
                      <p className="story-client-label">CLIENT PROJECT <span aria-hidden="true">/</span> {String(index + 1).padStart(2, "0")}</p>
                      {project.logo && <img className="story-client-logo" src={project.logo} alt="" />}
                      <h3>{project.title}</h3>
                      {(project.short || project.description) && <p className="story-client-description">{project.short ?? project.description}</p>}
                      {Boolean(project.tags?.length) && <ul className="story-client-tags" aria-label="Project highlights">{project.tags?.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
                      <div className="story-client-actions">
                        {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer">Lien<span aria-hidden="true">↗</span></a>}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section id="skills" className="story-section story-materials-section">
            <div className="story-section-heading">
              <p className="story-eyebrow">03 / TECHNOLOGIES</p>
              <h2>Languages, Frameworks & Logiciels que j'utilise</h2>
              <p>
                Voici un aperçu des technologies que j'utilise pour créer des applications web et mobiles. Je suis toujours en train d'explorer de nouvelles technologies pour améliorer mes compétences et offrir des solutions innovantes.
              </p>
            </div>

            <div className="story-skill-groups">
              {coreSkills.map((group) => (
                <div className="story-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.skills.map((skill) => skill.name).join(" · ")}</p>
                </div>
              ))}
            </div>

            {otherSkills.length > 0 && (
              <details className="story-more-skills">
                <summary>Base de données et outils</summary>
                <div className="story-supplementary-skills">
                  {otherSkills.map((group) => (
                    <p key={group.title}>
                      <strong>{group.title}:</strong>{" "}
                      {group.skills.map((skill) => skill.name).join(" · ")}
                    </p>
                  ))}
                </div>
              </details>
            )}
          </section>

          <section id="contact" className="story-section story-contact-section">
            <div className="story-contact-intro">
              <p className="story-eyebrow">04 / COMMENCER UNE CONVERSATION</p>
              <h2>Vous avez un projet en tête?</h2>
              <p>
                Dites-moi ce que vous essayez de créer. Je suis ouvert aux travaux freelance et
                de contract, et je serais ravi d'entendre parler de votre projet. Vous pouvez me contacter par email ou remplir le formulaire ci-dessous pour démarrer la conversation.
              </p>
              <a className="story-email-link" href={`mailto:${email}`}>
                {email}
              </a>
              <p className="story-location">{contact?.location ?? "Remote"}</p>
              <a
                className="story-resume-link"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
              >
                Voici mon CV <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="story-contact-form">
              <ContactForm sendTo={email} />
            </div>
          </section>
        </main>
        <ScrollToTop />
        <Footer />

        <ProjectModal
          project={selected}
          open={!!selected}
          onClose={() => setSelected(null)}
        />
      </div>
    </ThemeProvider>
  );
};

export default PortfolioPage;
