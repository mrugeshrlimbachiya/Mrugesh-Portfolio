import React from 'react';
import Navbar         from './components/Navbar';
import Hero           from './components/Hero';
import About          from './components/About';
import Experience     from './components/Experience';
import Skills         from './components/Skills';
import Certifications from './components/Certifications';
import Contact        from './components/Contact';
import Footer         from './components/Footer';

/**
 * App — Root component.
 * Sections are rendered in order; each is independently scrollable via anchor links.
 */
export default function App() {
  return (
    <>
      {/* Skip to main content (accessibility) */}
      <a href="#hero" className="skip-link">Skip to main content</a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Experience />
        <div className="divider" />
        <Skills />
        <div className="divider" />
        <Certifications />
        <div className="divider" />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
