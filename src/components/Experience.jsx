import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';
import './Experience.css';

const EXPERIENCE = [
  {
    id:       'cmss',
    company:  'CMSS Pvt. Ltd',
    role:     'Software Engineer',
    period:   'Jul 2024 – Present',
    type:     'Full-time',
    location: 'Mumbai, India',
    logo:     '🏢',
    color:    'var(--accent)',
    summary:  'Building enterprise-grade software solutions for major financial institutions and conglomerates across India and the Middle East.',
    clients: [
      {
        name:   'Aditya Birla Group',
        domain: 'Conglomerate / Fintech',
        points: [
          'Improved REST API throughput by 35% through query optimisation, caching strategies, and reactive programming with Spring WebFlux',
          'Implemented OAuth2 & Spring Security enhancements, reducing security vulnerabilities by 40% per SonarQube audits',
          'Led migration of legacy Android applications from Java to Kotlin, improving code maintainability and app performance',
          'Deployed microservices architecture components on AWS EC2, with S3 for document storage and RDS for managed databases',
          'Introduced AI-assisted test generation (GitHub Copilot + custom prompts), cutting manual test-writing time by 30%',
        ],
        tags: ['Java', 'Spring Boot', 'WebFlux', 'Kotlin', 'AWS', 'OAuth2'],
      },
      {
        name:   'NKGSB Co-op Bank',
        domain: 'Banking & Finance',
        points: [
          'Developed core banking transaction APIs with Spring Boot, serving 50,000+ active customers',
          'Integrated multi-factor authentication flows and encrypted data pipelines for regulatory compliance (RBI guidelines)',
          'Optimised PostgreSQL queries, reducing average API response time from 800 ms to under 200 ms',
          'Built Android banking application features: biometric login, UPI payment flows, and statement generation',
        ],
        tags: ['Spring Boot', 'PostgreSQL', 'Android', 'MFA', 'REST API'],
      },
      {
        name:   'Doha Bank',
        domain: 'International Banking',
        points: [
          'Architected and deployed microservices for cross-border payment processing with fault tolerance and circuit-breaker patterns',
          'Developed GraphQL endpoints to consolidate multiple legacy REST calls into single, flexible queries for the frontend teams',
          'Implemented AES-256 encryption for sensitive financial data at rest and in transit',
          'Containerised services using Docker, reducing environment inconsistencies and deployment times by 50%',
        ],
        tags: ['Microservices', 'GraphQL', 'Docker', 'Spring Cloud', 'AES-256'],
      },
      {
        name:   'SMFG India Credit',
        domain: 'Non-Banking Finance (NBFC)',
        points: [
          'Designed and implemented loan origination system APIs handling real-time credit scoring and document verification',
          'Integrated third-party CIBIL APIs and DigiLocker for instant KYC and credit bureau pulls',
          'Built Azure-hosted document management service with automated OCR processing pipeline',
          'Created admin dashboard backend with role-based access control (RBAC) and audit logging',
        ],
        tags: ['Java', 'Azure', 'RBAC', 'SQL Server', 'REST API'],
      },
    ],
  },
];

const PROJECTS = [
  {
    name:    'Reactive API Gateway',
    desc:    'Built a non-blocking API gateway using Spring Cloud Gateway + WebFlux that aggregates 12 downstream microservices with rate-limiting and JWT validation.',
    tags:    ['Spring WebFlux', 'Spring Cloud Gateway', 'JWT', 'Redis'],
    status:  'Production',
  },
  {
    name:    'Android Fintech App',
    desc:    'Migrated a 3-year-old Java Android banking application to Kotlin Coroutines + Jetpack Compose, achieving 40% reduction in codebase size.',
    tags:    ['Kotlin', 'Jetpack Compose', 'Coroutines', 'MVVM'],
    status:  'Shipped',
  },
  {
    name:    'Automated Test Suite Generator',
    desc:    'AI-powered tooling (Python + OpenAI API) that parses Spring Boot controller signatures and generates JUnit 5 + Mockito test skeletons automatically.',
    tags:    ['Python', 'OpenAI API', 'JUnit 5', 'Mockito'],
    status:  'Internal Tool',
  },
];

export default function Experience() {
  const { ref, visible } = useReveal();
  const [activeClient, setActiveClient] = useState(0);
  const exp = EXPERIENCE[0];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I&apos;ve <span>contributed</span></h2>
        </div>

        {/* Work Experience */}
        <div className={`exp__wrap reveal ${visible ? 'visible' : ''}`} ref={ref}>
          {/* Company header */}
          <div className="exp__company-card card">
            <div className="exp__company-logo">{exp.logo}</div>
            <div className="exp__company-info">
              <h3 className="exp__company-name">{exp.company}</h3>
              <p className="exp__role">{exp.role}</p>
              <div className="exp__meta">
                <span className="tag">{exp.period}</span>
                <span className="tag tag-purple">{exp.type}</span>
                <span className="exp__location">📍 {exp.location}</span>
              </div>
              <p className="exp__summary">{exp.summary}</p>
            </div>
          </div>

          {/* Client tabs */}
          <div className="exp__clients">
            {/* Tab nav */}
            <div className="exp__tabs" role="tablist" aria-label="Client projects">
              {exp.clients.map((c, i) => (
                <button
                  key={c.name}
                  className={`exp__tab ${activeClient === i ? 'active' : ''}`}
                  onClick={() => setActiveClient(i)}
                  role="tab"
                  aria-selected={activeClient === i}
                  aria-controls={`tab-panel-${i}`}
                >
                  <span className="exp__tab-name">{c.name}</span>
                  <span className="exp__tab-domain">{c.domain}</span>
                </button>
              ))}
            </div>

            {/* Tab panel */}
            {exp.clients.map((c, i) => (
              <div
                key={c.name}
                id={`tab-panel-${i}`}
                role="tabpanel"
                className={`exp__panel card ${activeClient === i ? 'active' : ''}`}
                hidden={activeClient !== i}
              >
                <div className="exp__panel-header">
                  <h4 className="exp__panel-name">{c.name}</h4>
                  <span className="tag tag-purple">{c.domain}</span>
                </div>
                <ul className="exp__points">
                  {c.points.map((pt) => (
                    <li key={pt} className="exp__point">
                      <span className="exp__point-icon" aria-hidden="true">▹</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="exp__panel-tags">
                  {c.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="exp__projects-section">
          <h3 className="exp__projects-title">Notable Projects</h3>
          <div className="exp__projects-grid">
            {PROJECTS.map((p) => (
              <div key={p.name} className="exp__project-card card">
                <div className="exp__project-header">
                  <span className="exp__project-icon" aria-hidden="true">⚙️</span>
                  <span className={`tag ${p.status === 'Production' ? '' : 'tag-purple'}`}>{p.status}</span>
                </div>
                <h4 className="exp__project-name">{p.name}</h4>
                <p className="exp__project-desc">{p.desc}</p>
                <div className="exp__project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
