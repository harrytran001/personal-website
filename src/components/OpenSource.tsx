import { ossContributions } from '../data/content.tsx';

export function OpenSource() {
  return (
    <section className="section" id="opensource" aria-labelledby="oss-heading">
      <div className="container">
        <p className="section-label reveal">Community</p>
        <h2 className="section-title reveal" id="oss-heading">
          Open-source contributions
        </h2>

        <div className="oss-list">
          {ossContributions.map((oss, idx) => (
            <div className="oss-item reveal" key={oss.project}>
              <div>
                <div className="oss-project">{oss.project}</div>
                <div className="oss-role">{oss.role}</div>
              </div>
              <ul className="exp-bullets">
                {oss.bullets.map((bullet, i) => (
                  <li key={`${idx}-${i}`}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
