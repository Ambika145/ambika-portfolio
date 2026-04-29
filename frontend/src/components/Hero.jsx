import { useRef } from 'react';
import { motion } from 'framer-motion';
import useMouseSpotlight from '../hooks/useMouseSpotlight.js';
import useMagnetic from '../hooks/useMagnetic.js';
import useCountUp from '../hooks/useCountUp.js';

const easeOut = [0.16, 1, 0.3, 1];

function SplitText({ text, italic = false, delay = 0 }) {
  return (
    <span className={`split${italic ? ' split--italic' : ''}`}>
      {Array.from(text).map((ch, i) => (
        <span className="split__mask" key={`${ch}-${i}`}>
          <motion.span
            className="split__char"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: delay + i * 0.04, ease: easeOut }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ profile }) {
  const heroRef = useRef(null);
  const ctaRef = useRef(null);
  useMouseSpotlight(heroRef);
  useMagnetic(ctaRef, 0.18);

  const [first, ...rest] = (profile?.name || 'Ambika Methre').split(' ');
  const last = (rest.join(' ') || '').trim();

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="ambient ambient--accent ambient--hero-1" aria-hidden="true" />
      <div className="ambient ambient--violet ambient--hero-2" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__corner hero__corner--tl" aria-hidden="true">
        <span>AM</span>
        <span>Édition · 01</span>
      </div>
      <div className="hero__corner hero__corner--tr" aria-hidden="true">
        <span>{profile?.location || 'Hyderabad, IN'}</span>
        <span>17.4°N · 78.5°E</span>
      </div>

      <div className="hero__inner">
        <div className="hero__main">
          <motion.div
            className="hero__kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          >
            <span className="status-dot" />
            <span>Available for new work</span>
            <em>·</em>
            <span>Q2 — 2026</span>
          </motion.div>

          <h1 className="hero__name">
            <span className="hero__name-line">
              <SplitText text={first} delay={0.2} />
            </span>
            {last && (
              <span className="hero__name-line hero__name-line--italic">
                <SplitText text={`${last}.`} italic delay={0.5} />
              </span>
            )}
          </h1>

          <motion.div
            className="hero__role"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: easeOut }}
          >
            <span className="hero__role-rule" />
            <span>{profile?.title || 'Full-Stack Developer'}</span>
            <span className="hero__role-tag">— building since 2023</span>
          </motion.div>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease: easeOut }}
          >
            I architect, build, and ship production-grade web apps end-to-end —
            from <em>Spring Boot</em> APIs and tuned <em>MySQL</em> queries to
            crisp <em>React</em> interfaces and <em>AWS</em> deployments.
            Independent ownership, no half-stack.
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: easeOut }}
          >
            <a ref={ctaRef} href="#projects" className="btn btn--primary btn--magnetic">
              <span>See selected work</span>
              <span className="btn__arrow">→</span>
            </a>
            <a href="#contact" className="btn btn--ghost">
              <span>Start a conversation</span>
            </a>
            {profile?.resumeUrl && (
              <a href={profile.resumeUrl} download className="link-underline link-arrow">
                Résumé <span>↓</span>
              </a>
            )}
          </motion.div>

          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.45, ease: easeOut }}
          >
            <Stat n={profile?.yearsExperience} suffix="+" label="Years building" />
            <Stat n={profile?.projectsDelivered} suffix="+" label="Projects shipped" />
            <Stat n={profile?.apiPerfBoost} suffix="%" label="API perf boost" />
            <Stat n={profile?.awsServicesCount} suffix="+" label="AWS services" />
          </motion.div>
        </div>

        <motion.aside
          className="hero__callout"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.9, ease: easeOut }}
        >
          <div className="callout-card callout-card--top">
            <div className="callout-card__head">
              <span className="callout-card__label">Now — Apr 2026</span>
              <span className="callout-card__pulse" />
            </div>
            <div className="callout-card__body">
              <strong>Lead Developer</strong>
              <span>OngoleBullsInvest · Innomax IT</span>
            </div>
          </div>
          <div className="callout-card callout-card--mid">
            <span className="callout-card__label">Stack</span>
            <div className="callout-card__chips">
              <span>Java 21</span>
              <span>Spring Boot</span>
              <span>React</span>
              <span>MySQL</span>
              <span>AWS</span>
            </div>
          </div>
          <div className="callout-card callout-card--bot">
            <span className="callout-card__label">Signature</span>
            <strong className="callout-card__sign">end-to-end ownership</strong>
          </div>
        </motion.aside>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about">
        <span>Scroll</span>
        <span className="hero__scroll-rule" />
      </a>
    </section>
  );
}

function Stat({ n, suffix, label }) {
  if (n == null) return null;
  const [value, ref] = useCountUp(n);
  return (
    <div className="stat" ref={ref}>
      <div className="stat__num">
        <span className="stat__num-value">{value}</span>
        <span className="stat__num-suffix">{suffix}</span>
      </div>
      <div className="stat__label">
        <span className="stat__label-rule" />
        {label}
      </div>
    </div>
  );
}
