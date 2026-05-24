// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { useTheme } from '../context/index';
import { IconSun, IconMoon, IconMenu, IconClose } from '../icons';

const LINKS = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Contact',   href: '#contact' },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('home');
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ['home','about','education','projects','contact'];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`nav-pill ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); go('#home'); }}>
          ASY<span style={{ opacity: 0.35, fontWeight: 400 }}>.</span>dev
        </a>

        <div className="nav-links">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => { e.preventDefault(); go(l.href); }}
              className={`nav-link ${active === l.href.slice(1) ? 'active' : ''}`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggle}>
            {dark ? <IconSun size={15} /> : <IconMoon size={15} />}
            <span className="d-none d-xl-inline">{dark ? 'Light' : 'Dark'}</span>
          </button>
          <a href="/admin/login" className="nav-admin-btn d-none d-lg-inline-flex">
            Admin
          </a>
          <button className="nav-burger" onClick={() => setOpen(true)}>
            <IconMenu size={16} />
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className={`mobile-nav ${open ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setOpen(false)}>
          <IconClose size={16} />
        </button>
        {LINKS.map(l => (
          <a key={l.href} href={l.href} className="mobile-nav-link"
            onClick={e => { e.preventDefault(); go(l.href); }}>
            {l.label}
          </a>
        ))}
        <a href="/admin/login" style={{ fontSize: '.78rem', color: 'var(--text-3)', marginTop: 24, textDecoration: 'none' }}>
          Admin Panel
        </a>
      </div>
    </>
  );
}
