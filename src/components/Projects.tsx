import { projects } from '../data/content.tsx';
import { ArrowRightIcon } from './icons.tsx';

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <p className="section-label reveal">Portfolio</p>
        <h2 className="section-title reveal" id="projects-heading">
          Projects
        </h2>

        <div className="projects-grid reveal">
          {projects.map((p) => (
            <article className="project-card" key={p.name}>
              <div className="project-type">{p.type}</div>
              <h3 className="project-name">{p.name}</h3>
              {p.award && (
                <span
                  className={`project-award${
                    p.award.variant === 'writing' ? ' project-award-writing' : ''
                  }`}
                >
                  {p.award.label}
                </span>
              )}
              <p className="project-desc">{p.description}</p>
              <div className="project-footer">
                <span className="project-stack">{p.stack}</span>
                {p.link && (
                  <a
                    className="project-link"
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.link.label}
                    <ArrowRightIcon className="icon" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
