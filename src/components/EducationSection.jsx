// src/components/EducationSection.jsx
import { EducationCanvas3D } from '../three/SectionCanvases';
import { IconGradCap, IconAward } from '../icons';

const EDUCATION = [
  {
    year: '2022 – Present', degree: 'B.Tech — Computer Science & Engineering',
    inst: 'Your University Name, Uttar Pradesh',
    grade: 'CGPA: 8.2 / 10.0',
    detail: 'Data Structures · Algorithms · DBMS · Operating Systems · Web Technologies · Computer Networks',
  },
  {
    year: '2020 – 2022', degree: 'Higher Secondary (12th Standard)',
    inst: 'Your School Name',
    grade: 'Percentage: 85%',
    detail: 'Physics · Chemistry · Mathematics · Computer Science',
  },
  {
    year: '2018 – 2020', degree: 'Secondary (10th Standard)',
    inst: 'Your School Name',
    grade: 'Percentage: 88%',
    detail: 'Strong foundation in sciences, mathematics, and logical reasoning.',
  },
];

const CERTS = [
  { title: 'React — The Complete Guide 2024',    issuer: 'Udemy',      year: '2024' },
  { title: 'Firebase Web Development',           issuer: 'Google',     year: '2023' },
  { title: 'Full Stack Open',                    issuer: 'Univ. Helsinki', year: '2023' },
  { title: 'Three.js Journey',                   issuer: 'Bruno Simon', year: '2024' },
  { title: 'JavaScript Algorithms & DS',         issuer: 'freeCodeCamp', year: '2022' },
];

export default function EducationSection() {
  return (
    <section id="education" className="section edu-section">
      <EducationCanvas3D />
      <div className="container section-inner">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Academic Journey</p>
            <h2 className="display-title">
              Education &<br /><span className="grad">Certifications</span>
            </h2>
          </div>
        </div>

        <div className="row g-5">
          {/* Timeline */}
          <div className="col-lg-7">
            <div className="d-flex align-items-center gap-3 mb-4" style={{ color: 'var(--text-2)' }}>
              <IconGradCap size={18} style={{ color: 'var(--cyan)' }} />
              <span style={{ fontSize: '.8rem', letterSpacing: '.1em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
                Academic Background
              </span>
            </div>
            <div className="timeline-track">
              {EDUCATION.map((e, i) => (
                <div key={i} className="timeline-node">
                  <div className="timeline-node-dot" />
                  <div className="timeline-card">
                    <p className="timeline-year">{e.year}</p>
                    <h4 className="timeline-degree">{e.degree}</h4>
                    <p className="timeline-inst">{e.inst}</p>
                    <span className="badge-grade">{e.grade}</span>
                    <p style={{ fontSize: '.78rem', color: 'var(--text-3)', marginTop: 10, marginBottom: 0, lineHeight: 1.6 }}>
                      {e.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-3 mb-4" style={{ color: 'var(--text-2)' }}>
              <IconAward size={18} style={{ color: 'var(--violet)' }} />
              <span style={{ fontSize: '.8rem', letterSpacing: '.1em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
                Certifications
              </span>
            </div>
            <div className="d-flex flex-column gap-3">
              {CERTS.map((c, i) => (
                <div key={i} className="cert-card">
                  <div className="cert-icon">
                    <IconAward size={16} />
                  </div>
                  <div>
                    <p className="cert-title">{c.title}</p>
                    <p className="cert-issuer">{c.issuer} · {c.year}</p>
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
