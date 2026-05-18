import { skillRows } from '../data/content.tsx';

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <p className="section-label reveal">Expertise</p>
        <h2 className="section-title reveal" id="skills-heading">
          Technical skills
        </h2>

        <div className="skills-rows">
          {skillRows.map((row) => (
            <div className="skill-row reveal" key={row.category}>
              <div
                className="skill-cat"
                dangerouslySetInnerHTML={{
                  // Editorial style: tight non-breaking spaces around slashes.
                  __html: row.category.replace(/ \/ /g, '\u00a0/\u00a0'),
                }}
              />
              <div className="skill-tags">
                {row.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className={`tag${tag.featured ? ' tag-featured' : ''}`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
