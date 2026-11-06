import React, { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About',          href: '#about' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('');

  // 1. Merged Scroll Listener
  useEffect(() => {
    // Get all section DOM elements once on mount
    const sections = NAV_LINKS.map(link => document.querySelector(link.href));

    const onScroll = () => {
      // Toggle navbar background state
      setScrolled(window.scrollY > 40);

      // Determine active link based on scroll position
      const scrollPos = window.scrollY + 120; // Offset accounts for fixed navbar height
      
      sections.forEach((section, i) => {
        if (!section) return;

        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActiveLink(NAV_LINKS[i].href);
        }
      });
    };

    // Listen for scroll events (passive: true improves scroll performance)
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Call it once on mount in case the user refreshes halfway down the page
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 2. Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else          document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // 3. Close mobile menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuOpen && !e.target.closest('.navbar') && !e.target.closest('.navbar__mobile')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [menuOpen]);

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <a href="#hero" className="navbar__logo" onClick={() => setMenuOpen(false)}>
            <span className="navbar__logo-bracket">&lt;</span>
            ML
            <span className="navbar__logo-bracket"> /&gt;</span>
          </a>

          {/* Desktop links */}
          <nav className="navbar__links" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`navbar__link ${activeLink === href ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault(); // Prevent default jump to allow smooth scroll
                  handleNavClick(href);
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="navbar__cta-group">
            <a
              href="https://drive.google.com/file/d/1g36OUfSKY_2PbmXDVoUDoP7KklB1FHTx/view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline navbar__cta"
            >
              Resume ↗
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1g36OUfSKY_2PbmXDVoUDoP7KklB1FHTx"
              className="btn btn-outline navbar__cta"
            >
              Download CV ↓
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu (Outside header to prevent z-index/backdrop-filter bugs) */}
      {/* ... inside the navbar__mobile div ... */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__mobile-links">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              className="navbar__mobile-link"
              style={{ animationDelay: `${i * 0.07}s` }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(href);
              }}
            >
              <span className="navbar__mobile-num">0{i + 1}.</span> {label}
            </a>
          ))}

          {/* Mobile-only CTA Group */}
          <div className="navbar__mobile-ctas" style={{ animationDelay: '0.4s' }}>
            <a
              href="https://drive.google.com/file/d/1g36OUfSKY_2PbmXDVoUDoP7KklB1FHTx/view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View Resume ↗
            </a>
            
            <a
              href="https://drive.google.com/uc?export=download&id=1g36OUfSKY_2PbmXDVoUDoP7KklB1FHTx"
              className="btn btn-outline"
              style={{ color: 'var(--text-primary)', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              Download CV ↓
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
