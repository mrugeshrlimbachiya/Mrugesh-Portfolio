import React, { useEffect, useRef } from 'react';
import './Hero.css';

const ROLES = ['scalable backend systems', 'microservices architectures', 'modern web applications', 'Android applications'];

export default function Hero() {
  const roleRef   = useRef(null);
  const indexRef  = useRef(0);
  const charRef   = useRef(0);
  const deletingRef = useRef(false);

  /* Typewriter effect */
  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;

    const tick = () => {
      const current = ROLES[indexRef.current];
      if (!deletingRef.current) {
        charRef.current++;
        el.textContent = current.slice(0, charRef.current);
        if (charRef.current === current.length) {
          deletingRef.current = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        charRef.current--;
        el.textContent = current.slice(0, charRef.current);
        if (charRef.current === 0) {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % ROLES.length;
        }
      }
      setTimeout(tick, deletingRef.current ? 60 : 95);
    };

    const timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      {/* Background grid */}
      <div className="hero__grid" aria-hidden="true" />

      {/* Glow orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          {/* Greeting badge */}
          <div className="hero__badge" aria-label="Status">
            <span className="hero__badge-dot" aria-hidden="true" />
            Available for freelance &amp; full-time opportunities
          </div>

          {/* Main heading */}
          <h1 className="hero__name">
            <span className="hero__name-line">Hi, I&apos;m</span>
            <span className="hero__name-main">Mrugesh</span>
            <span className="hero__name-last">Limbachiya</span>
          </h1>

          {/* Typewriter role */}
          <div className="hero__role-wrapper" aria-live="polite">
            <span className="hero__role-prefix">I&nbsp;build&nbsp;</span>
            <span className="hero__role-text" ref={roleRef} aria-label="Current role" />
            <span className="hero__cursor" aria-hidden="true">|</span>
          </div>

          {/* Tagline */}
          <p className="hero__tagline">
            Software Engineer crafting <strong>scalable backend systems</strong> and{' '}
            <strong>secure mobile applications</strong> with Java, Spring Boot,
            Android &amp; microservices. Experienced in <strong>fintech systems</strong>, API development, and optimizations.
            Based in Mumbai, India.
          </p>

          {/* CTA buttons */}
          <div className="hero__actions">
            <a
              href="https://drive.google.com/file/d/1QaF2QezdMbPyE5TCR5h-OiYJEoIniGK6/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hero__btn"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              View Resume
            </a>
            <a href="#contact" className="btn btn-outline hero__btn">
              Let&apos;s Talk
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>

          {/* Stats row */}
          <div className="hero__stats">
            {[
              { value: '2',   label: 'Years Experience' },
              { value: '8+',  label: 'Projects Shipped' },
              { value: '4+',    label: 'Enterprise Clients' },
              { value: 'Fintech', label: 'Domain Expertise' },
            ].map(({ value, label }) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-value">{value}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__avatar-wrap">
            <div className="hero__avatar-ring" />
            <div className="hero__avatar-inner">
              <div className="hero__avatar-initials">ML</div>
            </div>
            {/* Tech orbit chips */}
            {['Java', 'Spring Boot', 'Android', 'Web Development', 'Microservices'].map((tech, i) => (
              <div
                key={tech}
                className="hero__orbit-chip"
                style={{ '--i': i, '--total': 5 }}
              >
                <span className="hero__chip-inner">{tech}</span>
              </div>
            ))}
          </div>

          {/* Code card */}
          <div className="hero__code-card">
            <div className="hero__code-dots">
              <span /><span /><span />
            </div>
            <pre className="hero__code-body"><code>{`const engineer = {
  name: "Mrugesh",
  stack: ["Java", "Spring Boot",
          "Android", "Microservices"],
  domain: "Fintech Systems",
  status: "open_to_work"
};`}</code></pre>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
