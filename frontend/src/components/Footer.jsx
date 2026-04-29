import useLocalTime from '../hooks/useLocalTime.js';

export default function Footer({ profile }) {
  const time = useLocalTime();
  const initials = (profile?.name || 'AM')
    .split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__hero" aria-hidden="true">
        <span>{initials}</span>
      </div>

      <div className="footer__top">
        <div className="footer__sign">
          <span className="footer__by">
            <strong>{profile?.name || 'Ambika Methre'}</strong>
            <em>{profile?.title || 'Full-Stack Developer'}</em>
          </span>
        </div>

        <div className="footer__meta">
          <span className="footer__meta-label">Hyderabad · IN</span>
          <strong className="footer__time">{time}</strong>
        </div>

        <div className="footer__links">
          {profile?.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>}
          {profile?.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>}
          {profile?.email && <a href={`mailto:${profile.email}`}>Email <span>↗</span></a>}
          {profile?.resumeUrl && <a href={profile.resumeUrl} download>Résumé <span>↓</span></a>}
        </div>
      </div>

      <div className="footer__bot">
        <span className="footer__copy">© {year} {profile?.name || 'Ambika Methre'}. All rights reserved.</span>
        <span className="footer__stack">
          Crafted with React 18 · Spring Boot · MySQL · Framer Motion
        </span>
        <a href="#hero" className="footer__top-link">Back to top <span>↑</span></a>
      </div>
    </footer>
  );
}
