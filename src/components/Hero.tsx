import { heroStats, site } from '../data/content.tsx';
import { useHeroParallax } from '../hooks/useHeroParallax.ts';
import { MailIcon } from './icons.tsx';

export function Hero() {
  const nameRef = useHeroParallax<HTMLHeadingElement>();

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="container">
        <div className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Available for opportunities &nbsp;·&nbsp; {site.location}
        </div>

        <h1 className="hero-name" ref={nameRef}>
          {site.name}
        </h1>
        <div className="hero-rule" aria-hidden="true" />

        <p className="hero-desc">{site.tagline}</p>

        <div className="hero-stats" aria-label="Quick facts">
          {heroStats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-actions">
          <a className="btn-primary" href={`mailto:${site.email}`}>
            <MailIcon className="icon" />
            {site.email}
          </a>
          <a
            className="btn-ghost"
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="btn-ghost"
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="btn-ghost"
            href={site.links.medium}
            target="_blank"
            rel="noopener noreferrer"
          >
            Medium
          </a>
        </div>
      </div>
    </section>
  );
}
