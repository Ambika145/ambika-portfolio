import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import useLocalTime from '../hooks/useLocalTime.js';

const sections = [
  { id: 'hero', label: 'Index', num: '00' },
  { id: 'about', label: 'About', num: '01' },
  { id: 'skills', label: 'Stack', num: '02' },
  { id: 'experience', label: 'Work', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'education', label: 'Education', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' }
];

export default function SideRail({ profile }) {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const time = useLocalTime();
  const initials = (profile?.name || 'AM')
    .split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();

  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Desktop side rail */}
      <aside className="rail" aria-label="Primary navigation">
        <a href="#hero" className="rail__mark" aria-label="Home">
          <span>{initials}</span>
          <em>·</em>
        </a>
        <nav className="rail__nav">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rail__link${active === s.id ? ' is-active' : ''}`}
            >
              <span className="rail__num">{s.num}</span>
              <span className="rail__dot" />
              <span className="rail__label">{s.label}</span>
            </a>
          ))}
        </nav>
        <div className="rail__foot">
          <div className="rail__clock" title="Hyderabad local time">
            <span>HYD</span>
            <strong>{time}</strong>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="topbar">
        <a href="#hero" className="topbar__mark" onClick={closeMenu}>
          {initials}<span>·</span>
        </a>
        <div className="topbar__right">
          <ThemeToggle compact />
          <button
            type="button"
            className={`topbar__burger${open ? ' is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu sheet */}
      <div className={`menu-sheet${open ? ' is-open' : ''}`} onClick={closeMenu}>
        <nav className="menu-sheet__nav" onClick={(e) => e.stopPropagation()}>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={closeMenu}
              className={active === s.id ? 'is-active' : ''}
            >
              <span className="menu-sheet__num">{s.num}</span>
              <span>{s.label}</span>
            </a>
          ))}
          {profile?.resumeUrl && (
            <a href={profile.resumeUrl} download className="menu-sheet__resume" onClick={closeMenu}>
              ↓ Download résumé
            </a>
          )}
        </nav>
      </div>
    </>
  );
}
