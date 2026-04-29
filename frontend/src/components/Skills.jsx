import Reveal from './Reveal.jsx';

export default function Skills({ categories }) {
  const allSkills = (categories || []).flatMap((c) => c.skills || []);
  const drivers = allSkills
    .filter((s) => s.accent === 'primary' || s.accent === 'secondary')
    .map((s) => s.name);

  const driversSet = drivers.length ? [...drivers, ...drivers] : [];

  return (
    <section id="skills" className="section skills">
      <div className="ambient ambient--accent ambient--skills" aria-hidden="true" />
      <span className="section__index" aria-hidden="true">02</span>
      <div className="section__inner">
        <Reveal>
          <div className="eyebrow"><span>02</span> Stack</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-2">The tools I reach for, daily.</h2>
        </Reveal>

        {driversSet.length > 0 && (
          <Reveal delay={0.1}>
            <div className="marquee marquee--primary">
              <div className="marquee__track">
                {driversSet.map((name, i) => (
                  <span key={i} className="marquee__item">
                    <span>{name}</span><i>✦</i>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        <div className="skills__grid">
          {(categories || []).map((cat, i) => (
            <Reveal key={cat.id} delay={0.05 + i * 0.05}>
              <article className="skill-card">
                <span className="skill-card__corner skill-card__corner--tr" aria-hidden="true" />
                <header className="skill-card__head">
                  <span className="skill-card__icon">{cat.icon}</span>
                  <div>
                    <span className="skill-card__num">0{i + 1}</span>
                    <h3>{cat.title}</h3>
                  </div>
                </header>
                <div className="skill-card__tags">
                  {(cat.skills || []).map((s) => (
                    <span
                      key={s.id}
                      className={`chip${s.accent ? ` chip--${s.accent}` : ''}`}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
