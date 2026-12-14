import React from "react";
import { SiKaggle, SiGithub, SiLinkedin } from "react-icons/si";

export const Footer: React.FC = () => {
  return (
    <footer className="story-portfolio-footer text-sm text-[var(--muted)] border-t border-[var(--border)] py-6">
      <div className="footer-inner max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6">
        {/* Left: message */}
        <div>
          Soigneusement réalisé par{" "}
          <span className="font-medium text-[var(--text)]">Orian Vironneau</span>
        </div>

        {/* Right: social icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/nairo87"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[var(--text)] transition-colors"
          >
            <SiGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/orian-vironneau-bb0359195/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[var(--text)] transition-colors"
          >
            <SiLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
