import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { ProjectDesk, workbench } from './Studio';
import CaseStudy from './CaseStudy';
import { caseStudies } from './content/caseStudies';
import { achievements } from './content/achievements';
import './styles.css';

const email = 'kunalwagh916@gmail.com';
const github = 'https://github.com/Kaiser879';

function Mark() {
  return <svg className="mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="42" height="42" rx="12" />
    <path d="M9 23h7l4-10 5 17 4-8h6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function Header({ home }: { home: boolean }) {
  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="site-header shell">
      <a className="brand" href="/"><Mark /> <span>Kunal Wagh</span></a>
      <nav className="nav-links" aria-label="Main navigation">
        <a href={`${home ? '' : '/'}#work`}>Work</a>
        <a href={`${home ? '' : '/'}#about`}>About</a>
        <a className="pill pill-primary" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  </>;
}

function Footer() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Could not copy the address. You can select it or open the email link.');
    }
  }

  return <footer className="footer shell" id="contact" tabIndex={-1}>
    <Mark />
    <h2>Let’s make something useful.</h2>
    <p>Have a project in mind? I’d like to hear about it.</p>
    <div className="footer-actions">
      <a className="pill pill-primary" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
      <button type="button" className="pill pill-muted" onClick={copyAddress}>Copy address</button>
      <p role="status">{copyStatus}</p>
    </div>
    <div className="footer-bottom flex flex-wrap items-center justify-between gap-4">
      <a href="/" className="brand"><Mark /> Kunal Wagh</a>
      <a href={github}>GitHub ↗</a>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>;
}

function Home() {
  return <main id="content" tabIndex={-1}>
    <section className="hero shell" aria-labelledby="intro">
      <p className="hero-label"><span /> Software developer · Mumbai, India</p>
      <h1 id="intro">Hi, I’m <Mark /> Kunal.</h1>
      <p className="intro-text">I build tools for finding files, picking something to watch, and making Linux a little easier to live with.</p>
      <div className="hero-actions">
        <a className="pill pill-primary" href="#work"><span aria-hidden="true">↓</span> Try my projects</a>
        <a className="pill pill-muted" href={github}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <ProjectDesk />

    <section className="about-section shell" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <h2 id="about-title">I like solving the problems I run into.</h2>
      <div className="about-copy">
        <p>I’m a first-year CSE (AI &amp; ML) student at MIT Mumbai. I’m curious about Linux systems, local-first search, and where AI helps with tasks people already do.</p>
        <p>I care about the moments when software gets in your way: the file you can’t find, or the device that won’t reconnect.</p>
        <aside className="recognition" id="achievements" aria-label="Recognition">
          {achievements.map(achievement => (
            <a href={achievement.projectUrl} key={achievement.competition}>
              <span className="recognition-mark" aria-hidden="true">✳</span>
              <span><strong>{achievement.competition} {achievement.result.toLowerCase()}</strong><small>{achievement.organizer} · {achievement.project}</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </aside>
      </div>
    </section>
  </main>;
}

const path = window.location.pathname.replace(/\/+$/, '');
const projectIndex = workbench.findIndex(item => path === `/work/${item.slug}`);
const project = workbench[projectIndex];
if (project) document.title = `${project.title} | Kunal Wagh`;

function App() {
  useEffect(() => {
    const destination = document.getElementById(window.location.hash.slice(1));
    destination?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return <MotionConfig reducedMotion="user">
    <div id="top">
      <Header home={!path} />
      {project ? <main id="content" tabIndex={-1}>
        <CaseStudy
          project={project}
          study={caseStudies[project.slug]}
          previous={workbench[(projectIndex + workbench.length - 1) % workbench.length]}
          next={workbench[(projectIndex + 1) % workbench.length]}
        />
      </main> : path
        ? <main className="shell missing" id="content" tabIndex={-1}><h1>Page not found.</h1><a href="/">Return to the portfolio ↗</a></main>
        : <Home />}
      <Footer />
    </div>
  </MotionConfig>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
