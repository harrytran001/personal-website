import { site } from '../data/content.tsx';

export function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container footer-inner">
        <span className="footer-id">
          {site.name} &nbsp;·&nbsp; {site.email} &nbsp;·&nbsp; {site.location}
        </span>
        <nav className="footer-links" aria-label="Social links">
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.links.medium} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
