import Reveal from './Reveal.jsx';

const principles = [
  { kw: 'Backend-first', body: 'Spring Boot APIs designed for performance, with query tuning and connection pooling baked in.' },
  { kw: 'UI craft', body: 'React interfaces with disciplined component design and pixel-honest responsiveness.' },
  { kw: 'Cloud-native', body: 'Provisioning EC2, S3, RDS, and Route 53 — wiring the whole pipeline, not just the code.' },
  { kw: 'Production grade', body: 'SSL/TLS, schema design, and secure auth — every layer reviewed, not just the happy path.' }
];

export default function About({ profile }) {
  return (
    <section id="about" className="section about">
      <div className="ambient ambient--violet ambient--about" aria-hidden="true" />
      <span className="section__index" aria-hidden="true">01</span>
      <div className="section__inner about__grid">
        <div className="about__lead">
          <Reveal>
            <div className="eyebrow"><span>01</span> About</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display-2">
              I build the <em>full</em> stack —
              <br />not just half of it.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="about__sig">
              <span className="about__sig-mark">A</span>
              <em>Hyderabad · 2026</em>
            </div>
          </Reveal>
        </div>

        <div className="about__body">
          {profile?.aboutPara1 && (
            <Reveal delay={0.05}><p className="about__lead-para">{profile.aboutPara1}</p></Reveal>
          )}
          {profile?.aboutPara2 && (
            <Reveal delay={0.1}><p>{profile.aboutPara2}</p></Reveal>
          )}
          {profile?.aboutPara3 && (
            <Reveal delay={0.15}><p>{profile.aboutPara3}</p></Reveal>
          )}

          <Reveal delay={0.2}>
            <div className="principles">
              {principles.map((p, i) => (
                <div className="principle" key={p.kw}>
                  <span className="principle__num">{String(i + 1).padStart(2, '0')}</span>
                  <strong className="principle__kw">{p.kw}</strong>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
