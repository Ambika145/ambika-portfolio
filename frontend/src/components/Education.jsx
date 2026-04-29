import Reveal from './Reveal.jsx';

export default function Education({ education, certifications }) {
  return (
    <section id="education" className="section education">
      <span className="section__index" aria-hidden="true">05</span>
      <div className="section__inner">
        <Reveal>
          <div className="eyebrow"><span>05</span> Education &amp; Certs</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-2">
            Foundation, <em>formal</em> and otherwise.
          </h2>
        </Reveal>

        <div className="education__grid">
          <div className="education__col">
            <Reveal delay={0.1}>
              <h3 className="micro-title"><span>—</span> Education</h3>
            </Reveal>
            {(education || []).map((e, i) => (
              <Reveal key={e.id} delay={0.15 + i * 0.05}>
                <article className="edu-card">
                  <h4 className="edu-card__degree">
                    {e.degree}
                    {e.department && <em>{e.department}</em>}
                  </h4>
                  <p className="edu-card__uni">{e.university}</p>
                  <div className="edu-card__meta">
                    {e.yearLabel && <span className="pill pill--accent">{e.yearLabel}</span>}
                    {e.deptLabel && <span className="pill pill--violet">{e.deptLabel}</span>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="education__col">
            <Reveal delay={0.15}>
              <h3 className="micro-title"><span>—</span> Certifications</h3>
            </Reveal>
            <div className="cert-list">
              {(certifications || []).map((c, i) => (
                <Reveal key={c.id} delay={0.2 + i * 0.05}>
                  <article className={`cert-card cert-card--${c.iconClass || 'default'}`}>
                    <span className="cert-card__icon">{c.icon}</span>
                    <div>
                      <h4>{c.title}</h4>
                      <p>{c.issuer}</p>
                      <span className="cert-card__date">{c.issuedDate}</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
