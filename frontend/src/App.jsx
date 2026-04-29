import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { api } from './api.js';
import SideRail from './components/SideRail.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import PageLoader from './components/PageLoader.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.profile(),
      api.skills(),
      api.experiences(),
      api.projects(),
      api.education(),
      api.certifications()
    ])
      .then(([profile, skills, experiences, projects, education, certifications]) => {
        if (!cancelled) {
          setData({ profile, skills, experiences, projects, education, certifications });
        }
      })
      .catch((e) => !cancelled && setError(e.message));
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>
        {booting && (
          <PageLoader key="page-loader" onComplete={() => setBooting(false)} />
        )}
      </AnimatePresence>

      {error ? (
        <div className="app-error">
          <div>Could not reach the API.</div>
          <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>{error}</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.6, maxWidth: 480 }}>
            Make sure the Spring Boot backend is running on port 8080 and MySQL is up.
          </div>
        </div>
      ) : !data ? (
        <div className="app-loading">Loading…</div>
      ) : (
        <>
          <ScrollProgress />
          <SideRail profile={data.profile} />
          <main className="shell">
            <Hero profile={data.profile} />
            <About profile={data.profile} />
            <Skills categories={data.skills} />
            <Experience experiences={data.experiences} />
            <Projects projects={data.projects} profile={data.profile} />
            <Education education={data.education} certifications={data.certifications} />
            <Contact profile={data.profile} />
            <Footer profile={data.profile} />
          </main>
        </>
      )}
    </>
  );
}
