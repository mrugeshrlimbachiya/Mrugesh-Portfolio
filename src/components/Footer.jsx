import React from 'react';
import './Footer.css';

const LINKS = [
  { label: 'About',          href: '#about' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
];

const SOCIALS = [
  {
    label: 'LinkedIn',
    href:  'https://www.linkedin.com/in/mrugesh-limbachiya/',
    svg:   (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href:  'https://github.com/mrugeshrlimbachiya',
    svg:   (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    label: 'Medium',
    href:  'https://medium.com/@mrugeshrlimbachiya',
    svg:   (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
      </svg>
    ),
  },
  {
    label: 'Fiverr',
    href:  'https://www.fiverr.com/s/38QXY5k',
    svg:   (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.004 15.588a.995.995 0 1 0 .002-1.990.995.995 0 0 0-.002 1.99zm-.996-3.705h-1.33c-.27 0-.31-.12-.31-.31V8.96h1.64V7.5h-1.64V5.53h-1.49V7.5h-.99v1.46h.99v3.03c0 1.17.58 1.73 1.73 1.73h1.39v-1.84zM15.3 8.5c-.62 0-1.23.36-1.5.97V8.5h-1.5v5.1c0 .34.03.68.03.68h1.5v-2.97c0-.55.14-1.38.93-1.38.62 0 .79.46.79 1.05v3.3h1.49V9.96c0-1.09-.7-1.46-1.74-1.46zm-5.77 0c-1.7 0-3.08 1.2-3.08 2.98 0 1.77 1.37 2.97 3.08 2.97.97 0 1.79-.4 2.4-1.05l-.97-.97c-.34.37-.84.6-1.43.6-.87 0-1.56-.56-1.56-1.55h4.12v-.56c0-1.67-1.27-2.42-2.56-2.42zm-1.56 2.43c0-.59.5-1.01 1.14-1.01.63 0 1.12.42 1.12 1.01H7.97zm-5.02-4.4v5.78c0 .34.03.68.03.68h1.5V6.53H2.95zM2.68 5.6a.84.84 0 1 0 0-1.68.84.84 0 0 0 0 1.68z"/>
      </svg>
    ),
  },
  {
    label: 'Upwork',
    href:  'https://www.upwork.com/freelancers/~012e28d512247b11ec',
    svg:   (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="divider" />
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <a href="#hero" className="footer__logo" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
            <span className="footer__logo-bracket">&lt;</span>ML<span className="footer__logo-bracket"> /&gt;</span>
          </a>
          <p className="footer__tagline">
            Building scalable fintech and enterprise systems with Java, Spring Boot, and cloud technologies.
          </p>
          <div className="footer__socials">
            {SOCIALS.map(({ label, href, svg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label={label}
                title={label}
              >
                {svg}
              </a>
            ))}
          </div>
        </div>

        {/* Nav */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <p className="footer__nav-heading">Navigation</p>
          <ul className="footer__nav-list">
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="footer__nav-link">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hire */}
        <div className="footer__hire">
          <p className="footer__nav-heading">Hire me</p>
          <ul className="footer__nav-list">
            <li><a href="https://www.linkedin.com/in/mrugesh-limbachiya/" target="_blank" rel="noopener noreferrer" className="footer__nav-link">LinkedIn ↗</a></li>
            <li><a href="https://github.com/mrugeshrlimbachiya" target="_blank" rel="noopener noreferrer" className="footer__nav-link">GitHub ↗</a></li>
            <li><a href="mailto:mrugeshrlimbachiya@gmail.com" className="footer__nav-link">Email ↗</a></li>
            <li><a href="https://www.fiverr.com/s/38QXY5k" target="_blank" rel="noopener noreferrer" className="footer__nav-link">Fiverr ↗</a></li>
            <li><a href="https://www.upwork.com/freelancers/~012e28d512247b11ec" target="_blank" rel="noopener noreferrer" className="footer__nav-link">Upwork ↗</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {year} Mrugesh Limbachiya. All rights reserved.
          </p>
          <p className="footer__made">
            Built with React, Vite & modern web technologies.
          </p>
        </div>
      </div>
    </footer>
  );
}
