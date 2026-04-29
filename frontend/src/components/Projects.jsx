import { useRef } from 'react';
import Reveal from './Reveal.jsx';
import useTilt from '../hooks/useTilt.js';

export default function Projects({ projects, profile }) {
  return (
    <section id="projects" className="section projects">
      <div className="ambient ambient--violet ambient--projects-1" aria-hidden="true" />
      <div className="ambient ambient--accent ambient--projects-2" aria-hidden="true" />
      <span className="section__index" aria-hidden="true">04</span>
      <div className="section__inner">
        <div className="projects__head">
          <div>
            <Reveal>
              <div className="eyebrow"><span>04</span> Selected work</div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2">
                Things I've built, <em>end</em> to end.
              </h2>
            </Reveal>
          </div>
          {profile?.github && (
            <Reveal delay={0.1}>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link-arrow link-arrow--lg link-underline">
                Everything on GitHub <span>→</span>
              </a>
            </Reveal>
          )}
        </div>

        <div className="projects__grid">
          {(projects || []).map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.06}>
              <ProjectCard project={p} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  useTilt(ref, { max: 5 });
  const num = String(index + 1).padStart(2, '0');
  const primaryHref = project.liveUrl && project.liveUrl !== '#'
    ? project.liveUrl
    : project.githubUrl;

  return (
    <article
      ref={ref}
      className={`project-card${project.featured ? ' project-card--featured' : ''}`}
    >
      <a
        href={primaryHref || '#'}
        target={primaryHref?.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="project-card__inner"
        aria-label={`Open project ${project.title}`}
      >
        <div className="project-card__spotlight" aria-hidden="true" />
        <div className="project-card__media">
          <span className="project-card__bg-text">{project.visualText}</span>
          <span className="project-card__icon">{project.visualIcon}</span>
          <div className={`project-card__gradient project-card__gradient--${project.visualClass || 'pv-1'}`} />
          <div className="project-card__corner project-card__corner--tl" />
          <div className="project-card__corner project-card__corner--br" />
          <div className="project-card__overlay">
            <span className="project-card__overlay-tag">Open project</span>
            <span className="project-card__overlay-arrow">→</span>
          </div>
        </div>
        <div className="project-card__content">
          <div className="project-card__top">
            <span className="project-card__num">N° {num}</span>
            {project.featured && <span className="pill pill--accent pill--sm">Featured</span>}
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>
          <div className="project-card__tech">
            {(project.techStack || []).map((t, i) => (
              <span key={i} className="chip chip--mono chip--sm">{t}</span>
            ))}
          </div>
          <div className="project-card__links">
            {project.githubUrl && (
              <span className="link-arrow link-underline">
                Source <span>→</span>
              </span>
            )}
            {project.liveUrl && project.liveUrl !== '#' && (
              <span className="link-arrow link-arrow--accent link-underline">
                Live preview <span>↗</span>
              </span>
            )}
          </div>
        </div>
      </a>
    </article>
  );
}
