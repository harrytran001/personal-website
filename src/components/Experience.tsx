import { experiences } from '../data/content.tsx';

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-heading">
      <div className="container">
        <p className="section-label reveal">Work</p>
        <h2 className="section-title reveal" id="exp-heading">
          Work experience
        </h2>

        <div className="exp-list">
          {experiences.map((exp, idx) => (
            <article
              className="exp-item reveal"
              key={`${exp.company}-${exp.dates}`}
            >
              <div>
                <div className="exp-company">{exp.company}</div>
                <div className="exp-dates">{exp.dates}</div>
                {exp.current && (
                  <span className="badge-current">
                    <span className="badge-current-dot" aria-hidden="true" />
                    Current
                  </span>
                )}
              </div>
              <div>
                <div className="exp-role">{exp.role}</div>
                {exp.stack && <div className="exp-stack">{exp.stack}</div>}
                <ul className="exp-bullets">
                  {exp.bullets.map((bullet, i) => (
                    <li key={`${idx}-${i}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
