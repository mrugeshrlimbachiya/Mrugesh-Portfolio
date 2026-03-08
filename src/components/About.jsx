import React from 'react';
import useReveal from '../hooks/useReveal';
import './About.css';

const HIGHLIGHTS = [
  { icon: '🎓', label: 'Education', value: 'B.E. Computer Engineering (Hons. Cyber Security)', sub: 'University of Mumbai' },
  { icon: '💼', label: 'Experience', value: '2 Years Professional', sub: 'CMSS Pvt. Ltd' },
  { icon: '📍', label: 'Location',   value: 'Mumbai, India',         sub: 'Open to Remote' },
  { icon: '🚀', label: 'Focus',  value: 'Scalable Systems',      sub: 'Backend & Mobile' },
];

const STRENGTHS = [
  'Designing & building high-performance REST APIs and microservices',
  'Android application development',
  'Implementing secure authentication and authorization using Spring Security',
  'Database optimisation across MySQL, PostgreSQL, SQL Server',
  'Cloud infrastructure on AWS (EC2, S3, IAM, RDS)',
  'Automated testing and code quality enforcement using JUnit and SonarQube',
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <p className="section-label">About Me</p>
          <h2 className="section-title">Engineer behind <span>the systems</span></h2>
        </div>

        <div className={`about__grid reveal ${visible ? 'visible' : ''}`} ref={ref}>
          {/* Text block */}
          <div className="about__text">
            <p className="about__intro">
              I&apos;m a <strong>Software Engineer</strong> focused on building
              scalable backend systems and secure mobile applications. My work
              combines clean architecture, performance optimisation, and
              real-world enterprise constraints to deliver reliable production systems.
            </p>
            <p className="about__para">
              Currently at <strong>CMSS Pvt. Ltd</strong>, I contribute to
              enterprise fintech systems for clients including
              <em> Aditya Birla Group, NKGSB Co-operative Bank, Doha Bank,</em>
              and <em>SMFG India Credit.</em> My work spans building and
              optimising REST APIs, implementing reactive services with
              Spring WebFlux, leading Android platform migrations,
              and developing microservices that support high-volume
              financial workflows.
            </p>
            <p className="about__para">
              I hold a <strong>B.E. in Computer Engineering with Honours in Cyber Security</strong>{' '}
              from the University of Mumbai. This background influences how I
              approach application security, secure coding practices, and
              compliance requirements common in fintech platforms.
            </p>

            {/* Strengths */}
            <div className="about__strengths">
              <h3 className="about__strengths-title">What I do well</h3>
              <ul className="about__strengths-list">
                {STRENGTHS.map((item) => (
                  <li key={item} className="about__strengths-item">
                    <span className="about__check" aria-hidden="true">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Freelance links */}
            <div className="about__freelance">
              <p className="about__freelance-label">Available on</p>
              <div className="about__freelance-links">
                <a href="https://www.fiverr.com/s/38QXY5k" target="_blank" rel="noopener noreferrer" className="about__freelance-btn">
                  Fiverr ↗
                </a>
                <a href="https://www.upwork.com/freelancers/~012e28d512247b11ec" target="_blank" rel="noopener noreferrer" className="about__freelance-btn">
                  Upwork ↗
                </a>
              </div>
            </div>
          </div>

          {/* Highlights grid */}
          <div className="about__highlights">
            {HIGHLIGHTS.map(({ icon, label, value, sub }) => (
              <div key={label} className="about__highlight-card card">
                <span className="about__highlight-icon">{icon}</span>
                <div>
                  <p className="about__highlight-label">{label}</p>
                  <p className="about__highlight-value">{value}</p>
                  <p className="about__highlight-sub">{sub}</p>
                </div>
              </div>
            ))}

            {/* Education detail card */}
            <div className="about__edu-card card">
              <div className="about__edu-badge">🏛️</div>
              <div>
                <p className="about__highlight-label">University</p>
                <p className="about__edu-name">University of Mumbai</p>
                <p className="about__edu-degree">B.E. Computer Engineering</p>
                <p className="about__edu-honors">Hons. Cyber Security</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
