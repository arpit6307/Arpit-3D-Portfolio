// src/components/HeroSection.jsx
import { useState, useEffect } from 'react';
import { HeroCanvas3D } from '../three/SectionCanvases';
import { IconDownload, IconMail, IconGithub, IconLinkedin, IconArrowRight } from '../icons';

const ROLES = ['Full Stack Developer', 'React.js Specialist', 'Firebase Expert', 'Three.js Craftsman', 'UI/UX Engineer'];

// SVG spinning ring dashes
function PhotoRingSVG({ size }) {
  return (
    <svg width={size + 20} height={size + 20} viewBox={`0 0 ${size+20} ${size+20}`}
      className="photo-ring-svg" style={{ position: 'absolute', inset: -10, width: size+20, height: size+20 }}>
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#63c7ff" />
          <stop offset="50%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#63c7ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx={(size+20)/2} cy={(size+20)/2} r={size/2 + 4}
        fill="none" stroke="url(#ringGrad)" strokeWidth="1.5"
        strokeDasharray="12 6"
      />
    </svg>
  );
}

export default function HeroSection({ heroPhoto }) {
  const [roleIdx, setRoleIdx]   = useState(0);
  const [shown, setShown]       = useState('');
  const [erasing, setErasing]   = useState(false);

  useEffect(() => {
    const target = ROLES[roleIdx];
    let t;
    if (!erasing) {
      if (shown.length < target.length) {
        t = setTimeout(() => setShown(target.slice(0, shown.length + 1)), 65);
      } else {
        t = setTimeout(() => setErasing(true), 2000);
      }
    } else {
      if (shown.length > 0) {
        t = setTimeout(() => setShown(shown.slice(0, -1)), 35);
      } else {
        setErasing(false);
        setRoleIdx(i => (i + 1) % ROLES.length);
      }
    }
    return () => clearTimeout(t);
  }, [shown, erasing, roleIdx]);

  const size = 360;

  return (
    <section id="home" className="hero section">
      <HeroCanvas3D />

      <div className="container section-inner" style={{ paddingTop: 100 }}>
        <div className="row align-items-center g-5 g-lg-4">

          {/* ── Left text ── */}
          <div className="col-lg-6 text-center text-lg-start hero-txt">
            <div className="hero-tag fade-up d1">
              <span className="hero-tag-dot" />
              Available for hire
            </div>

            <h1 className="hero-name fade-up d2">
              Arpit<br />
              <span className="hero-name-grad">Singh Yadav</span>
            </h1>

            <p className="hero-role-line fade-up d3">
              &gt;&nbsp;
              <span className="typed">{shown}</span>
              <span className="cursor-blink" />
            </p>

            <p className="hero-desc fade-up d4">
              Crafting high-performance, visually stunning web experiences.
              I build from pixel-perfect frontends to robust cloud backends —
              React, Firebase, Three.js, Node.js.
            </p>

            <div className="hero-btns fade-up d5">
              <a href="#contact" className="btn-primary">
                <IconMail size={16} /> Hire Me
              </a>
              <a href="/Arpit_Resume.pdf" className="btn-ghost" target="_blank" rel="noreferrer">
                <IconDownload size={16} /> Resume
              </a>
            </div>

            <div className="hero-socials fade-up d6">
              <a href="https://github.com/arpit6307" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
                <IconGithub size={18} />
              </a>
              <a href="https://linkedin.com/in/arpit-singh-yadav" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                <IconLinkedin size={18} />
              </a>
              <a href="mailto:arpit@email.com" className="social-btn" aria-label="Email">
                <IconMail size={18} />
              </a>
            </div>
          </div>

          {/* ── Right photo ── */}
          <div className="col-lg-6 d-flex justify-content-center fade-up d4">
            <div className="hero-photo-wrap">
              <div className="hero-photo-outer" style={{ width: size, height: size }}>
                <div className="hero-photo-glow" />
                <PhotoRingSVG size={size} />
                <img
                  src={heroPhoto || `https://ui-avatars.com/api/?name=Arpit+Singh+Yadav&size=400&background=0a1628&color=63c7ff&bold=true&format=png`}
                  alt="Arpit Singh Yadav"
                  className="hero-photo-img"
                />
                <div className="hero-photo-frame" />
              </div>

              {/* Stat chips */}
              <div className="stat-chip" style={{ top: 20, right: -24 }}>
                <div>
                  <div className="chip-val">15+</div>
                  <div className="chip-lbl">Projects</div>
                </div>
              </div>
              <div className="stat-chip" style={{ bottom: 40, left: -32 }}>
                <div>
                  <div className="chip-val">2+</div>
                  <div className="chip-lbl">Years Exp.</div>
                </div>
              </div>
              <div className="stat-chip" style={{ top: 90, left: -40 }}>
                <div>
                  <div className="chip-val">10+</div>
                  <div className="chip-lbl">Technologies</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll hint */}
        <div className="d-flex flex-column align-items-center gap-2 mt-5 fade-up d8" style={{ opacity: .4 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--text-3)' }}>
            Scroll
          </span>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
        </div>
      </div>
    </section>
  );
}
