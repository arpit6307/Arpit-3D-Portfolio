// src/components/AboutSection.jsx
import { AboutCanvas3D } from '../three/SectionCanvases';
import { IconCode, IconDatabase, IconLayers, IconCloud } from '../icons';

const SKILL_GROUPS = [
  {
    label: 'Frontend', color: '#63c7ff', icon: <IconCode size={16} />,
    skills: ['React.js', 'JavaScript ES2024', 'TypeScript', 'HTML5/CSS3', 'Bootstrap', 'Tailwind CSS', 'Three.js', 'Framer Motion', 'GSAP'],
  },
  {
    label: 'Backend', color: '#a78bfa', icon: <IconDatabase size={16} />,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Firebase', 'MongoDB', 'PostgreSQL', 'GraphQL'],
  },
  {
    label: 'Full Stack', color: '#34d399', icon: <IconLayers size={16} />,
    skills: ['React Native', 'Next.js', 'PWA', 'Responsive Design', 'Authentication', 'Real-time Apps'],
  },
  {
    label: 'DevOps / Cloud', color: '#fbbf24', icon: <IconCloud size={16} />,
    skills: ['Firebase Hosting', 'Cloudinary', 'Vercel', 'GitHub Actions', 'Vite', 'Webpack', 'Docker (basics)'],
  },
];

const STATS = [
  { num: '15+', label: 'Projects shipped' },
  { num: '2+',  label: 'Years coding' },
  { num: '10+', label: 'Technologies' },
  { num: '100%', label: 'Passion' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <AboutCanvas3D />
      <div className="container section-inner">
        <div className="row g-5 align-items-start">

          {/* ── Left ── */}
          <div className="col-lg-5">
            <p className="eyebrow">Who I am</p>
            <h2 className="display-title">
              Building the<br />
              <span className="grad">web of tomorrow</span>
            </h2>

            <p className="lead-text mb-4">
              I'm <strong style={{ color: 'var(--text)', fontWeight: 700 }}>Arpit Singh Yadav</strong> — a full-stack
              developer from Uttar Pradesh, India. I turn complex ideas into fast,
              beautiful, and maintainable web applications.
            </p>
            <p style={{ fontSize: '.9rem', color: 'var(--text-2)', lineHeight: 1.85, marginBottom: 40 }}>
              My craft spans from interactive 3D experiences with Three.js to scalable
              Firebase cloud architectures. I believe the best software is invisible —
              you only feel the result. Clean code, obsessive UI detail, and real-world
              performance are non-negotiable for me.
            </p>

            {/* Stats */}
            <div className="row g-0">
              {STATS.map(s => (
                <div key={s.label} className="col-6">
                  <div className="stat-block">
                    <div className="stat-block-num">{s.num}</div>
                    <div className="stat-block-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Skill grid ── */}
          <div className="col-lg-7">
            <div className="row g-3">
              {SKILL_GROUPS.map(g => (
                <div key={g.label} className="col-md-6">
                  <div className="card-glass h-100">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div style={{
                        width: 38, height: 38, borderRadius: 10,
                        background: `${g.color}18`, border: `1px solid ${g.color}44`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: g.color,
                      }}>
                        {g.icon}
                      </div>
                      <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: '.9rem' }}>
                        {g.label}
                      </span>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {g.skills.map(sk => (
                        <span key={sk} className="skill-orbit-chip">
                          <span className="skill-dot" style={{ background: g.color }} />
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
