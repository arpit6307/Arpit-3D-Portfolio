// src/components/Footer.jsx
import { IconGithub, IconLinkedin, IconMail, IconArrowUp, IconHeart } from '../icons';

const LINKS = [
  { l:'Home',href:'#home' },{ l:'About',href:'#about' },
  { l:'Education',href:'#education' },{ l:'Projects',href:'#projects' },
  { l:'Contact',href:'#contact' },
];
const go = href => document.querySelector(href)?.scrollIntoView({ behavior:'smooth' });

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="footer-brand">Arpit Singh Yadav</div>
            <p className="footer-sub">
              Full Stack Developer · React · Firebase · Three.js<br />
              Building premium digital experiences from India.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="https://github.com/arpit6307" target="_blank" rel="noreferrer" className="social-btn"><IconGithub size={17}/></a>
              <a href="https://linkedin.com/in/arpit-singh-yadav" target="_blank" rel="noreferrer" className="social-btn"><IconLinkedin size={17}/></a>
              <a href="mailto:arpit@email.com" className="social-btn"><IconMail size={17}/></a>
            </div>
          </div>

          <div className="col-lg-2 col-6">
            <p className="footer-heading">Navigation</p>
            {LINKS.map(l => (
              <a key={l.href} href={l.href}
                onClick={e=>{ e.preventDefault(); go(l.href); }}
                className="footer-link">{l.l}</a>
            ))}
          </div>

          <div className="col-lg-3 col-6">
            <p className="footer-heading">Work</p>
            <a href="https://github.com/arpit6307" target="_blank" rel="noreferrer" className="footer-link">GitHub Profile</a>
            <a href="#projects" onClick={e=>{e.preventDefault();go('#projects')}} className="footer-link">All Projects</a>
            <a href="/Arpit_Resume.pdf" target="_blank" rel="noreferrer" className="footer-link">Resume / CV</a>
          </div>

          <div className="col-lg-3">
            <p className="footer-heading">Let's Talk</p>
            <p className="footer-sub" style={{ marginBottom: 16 }}>
              Open to full-time roles, freelance projects, and collaborations.
            </p>
            <a href="mailto:arpit@email.com" className="btn-primary d-inline-flex" style={{ fontSize: '.82rem', padding: '10px 20px' }}>
              <IconMail size={14} /> Say Hello
            </a>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <p className="footer-credit mb-0">
            Developed with <IconHeart size={13} className="heart" /> by Arpit Singh Yadav
            &nbsp;·&nbsp; &copy; {new Date().getFullYear()} All rights reserved
          </p>
          <button
            className="footer-back-top"
            onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
          >
            <IconArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
