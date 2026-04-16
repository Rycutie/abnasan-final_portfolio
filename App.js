import React, { useState, useEffect } from 'react';
import './index.css';

import AboutMe    from './components/AboutMe';
import Education  from './components/Education';
import Experience from './components/Experience';
import Skills     from './components/Skills';
import Contact    from './components/Contact';

const NAV = [
  { id: 'about',      label: 'About'      },
  { id: 'education',  label: 'Education'  },
  { id: 'experience', label: 'Experience' },
  { id: 'skills',     label: 'Skills'     },
  { id: 'contact',    label: 'Contact'    },
];

function App() {
  const [dark,      setDark]      = useState(true);
  const [active,    setActive]    = useState('about');
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* Apply light-mode class to <html> so CSS vars cascade */
  useEffect(() => {
    document.documentElement.classList.toggle('light', !dark);
    document.body.classList.toggle('light', !dark);
  }, [dark]);

  /* Track active nav item via IntersectionObserver */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.45 }
    );
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* ── Ambient starfield ── */}
      <div className="ambient" />

      {/* ── Sticky nav ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: dark ? 'rgba(8,12,16,0.93)' : 'rgba(240,235,224,0.93)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(200,168,75,0.18)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height: 54 }}>

            {/* Logo */}
            <span className="display font-black tracking-widest gold-shine" style={{ fontSize:'0.85rem' }}>
              ✦ PORTFOLIO
            </span>

            {/* Desktop links */}
            <ul className="hide-mobile" style={{ display:'flex', gap:'2rem', listStyle:'none', margin:0, padding:0 }}>
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <button
                    className={`nav-link${active === id ? ' active' : ''}`}
                    onClick={() => scrollTo(id)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right controls */}
            <div style={{ display:'flex', alignItems:'center', gap: '1rem' }}>
              {/* Dark / light toggle */}
              <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
                <span style={{ fontSize:'0.85rem' }}>{dark ? '🌙' : '☀️'}</span>
                <div
                  className={`toggle-track${dark ? '' : ' on'}`}
                  onClick={() => setDark(d => !d)}
                  title="Toggle theme"
                >
                  <div className="toggle-thumb" />
                </div>
              </div>

              {/* Mobile hamburger */}
              <button
                className="nav-link"
                style={{ fontSize:'1.1rem', lineHeight:1 }}
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Menu"
              >
                {menuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div style={{
              borderTop: '1px solid rgba(200,168,75,.15)',
              padding: '0.75rem 0 1rem',
              display: 'flex', flexDirection: 'column', gap: '0.65rem',
            }}>
              {NAV.map(({ id, label }) => (
                <button
                  key={id}
                  className={`nav-link text-left${active === id ? ' active' : ''}`}
                  onClick={() => scrollTo(id)}
                >
                  ✦ {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero header ── */}
      <header style={{
        padding: '5rem 1.5rem 4rem',
        textAlign: 'center',
        borderBottom: '1px solid rgba(200,168,75,.14)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* soft glow behind text */}
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none',
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(200,168,75,.05) 0%, transparent 70%)',
        }} />

        <div className="fade-up" style={{ position:'relative', zIndex:1 }}>
          <p className="sec-label" style={{ letterSpacing:'0.45em', marginBottom:'0.9rem' }}>
            Welcome
          </p>

          <h1
            className="display font-black gold-shine hero-title"
            style={{ fontSize:'clamp(2rem,5.5vw,3.8rem)', letterSpacing:'0.18em', lineHeight:1.1 }}
          >
            My Portfolio
          </h1>

          <div className="divider" style={{ maxWidth: 360, margin: '1rem auto' }}>
            <span className="divider-symbol">◆</span>
          </div>

          <p className="fade-up delay-1"
            style={{ fontStyle:'italic', fontSize:'1.1rem', color:'var(--text-mute)', maxWidth:440, margin:'0 auto', lineHeight:1.7 }}>
            "Building clean, accessible web experiences — one component at a time."
          </p>

          {/* Tech tags */}
          <div className="fade-up delay-2" style={{ display:'flex', justifyContent:'center', gap:'0.65rem', marginTop:'1.4rem', flexWrap:'wrap' }}>
            {[
              { label:'React',      c:'#5ba8d4' },
              { label:'Tailwind',   c:'#3aafa9' },
              { label:'JavaScript', c:'#c8a84b' },
              { label:'Node.js',    c:'#7aad6e' },
            ].map(b => (
              <span key={b.label} className="badge"
                style={{ borderColor:`${b.c}55`, color:b.c, background:`${b.c}12` }}>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '0.5rem 1.5rem 5rem', position:'relative', zIndex:1 }}>
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <footer style={{
        textAlign:'center', padding:'2.5rem 1rem',
        borderTop:'1px solid rgba(200,168,75,.12)',
        position:'relative', zIndex:1,
      }}>
        <div className="divider" style={{ maxWidth:260, margin:'0 auto 1rem' }}>
          <span className="divider-symbol">◆</span>
        </div>
        <p className="display text-xs tracking-widest" style={{ color:'rgba(200,168,75,.35)', letterSpacing:'0.22em' }}>
          CRAFTED WITH ♥ &nbsp;·&nbsp; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;