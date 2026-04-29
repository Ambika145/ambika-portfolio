import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';

export default function Experience({ experiences }) {
  const [activeId, setActiveId] = useState(experiences?.[0]?.id);
  const active = experiences?.find((e) => e.id === activeId) || experiences?.[0];

  return (
    <section id="experience" className="section experience">
      <span className="section__index" aria-hidden="true">03</span>
      <div className="section__inner">
        <Reveal>
          <div className="eyebrow"><span>03</span> Work</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-2">
            A record of <em>what</em> I've shipped.
          </h2>
        </Reveal>

        <div className="experience__layout">
          <Reveal delay={0.1}>
            <div className="timeline">
              {(experiences || []).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className={`timeline__item${e.id === active?.id ? ' is-active' : ''}`}
                  onClick={() => setActiveId(e.id)}
                >
                  <span className="timeline__node" />
                  <div className="timeline__copy">
                    <span className="timeline__period">{e.period}</span>
                    <strong className="timeline__company">{e.company}</strong>
                    <span className="timeline__role">{e.role}</span>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="experience__panel">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <header className="exp-header">
                    <h3>{active.role}</h3>
                    <div className="exp-header__meta">
                      <span className="pill pill--accent">@ {active.company}</span>
                      <span className="pill">📍 {active.location}</span>
                      <span className="pill pill--mono">{active.period}</span>
                    </div>
                  </header>

                  <div className="exp-projects">
                    {(active.projects || []).map((p, idx) => (
                      <article key={p.id} className="exp-project">
                        <span className="exp-project__index">P/{String(idx + 1).padStart(2, '0')}</span>
                        <header>
                          <h4>{p.name}</h4>
                          {p.badge && <span className="pill pill--accent pill--sm">{p.badge}</span>}
                        </header>
                        {p.techStack?.length > 0 && (
                          <div className="exp-project__stack">
                            {p.techStack.map((t, i) => (
                              <span className="chip chip--mono" key={i}>{t}</span>
                            ))}
                          </div>
                        )}
                        <ul className="exp-project__bullets">
                          {(p.bullets || []).map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
