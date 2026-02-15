import React from 'react';
import useReveal from '../hooks/useReveal';
import './Certifications.css';

const CERTS = [
  {
    name:   'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date:   '2024',
    icon:   '☁️',
    color:  '#ff9900',
    url:    '#',
  },
  {
    name:   'Oracle Certified Associate: Java SE 8 Programmer',
    issuer: 'Oracle',
    date:   '2023',
    icon:   '☕',
    color:  '#f80000',
    url:    '#',
  },
  {
    name:   'Spring Professional Certification',
    issuer: 'VMware / Broadcom',
    date:   '2024',
    icon:   '🍃',
    color:  '#6db33f',
    url:    '#',
  },
  {
    name:   'Android Developer Fundamentals',
    issuer: 'Google',
    date:   '2023',
    icon:   '🤖',
    color:  '#3ddc84',
    url:    '#',
  },
  {
    name:   'Docker & Kubernetes Essentials',
    issuer: 'Docker / CNCF',
    date:   '2024',
    icon:   '🐳',
    color:  '#2496ed',
    url:    '#',
  },
  {
    name:   'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date:   '2022',
    icon:   '🔐',
    color:  '#0f62fe',
    url:    '#',
  },
  {
    name:   'Python for Data Science & AI',
    issuer: 'IBM / Coursera',
    date:   '2023',
    icon:   '🐍',
    color:  '#ffd43b',
    url:    '#',
  },
  {
    name:   'Microservices with Spring Cloud',
    issuer: 'Udemy',
    date:   '2024',
    icon:   '🔗',
    color:  'var(--accent)',
    url:    '#',
  },
];

export default function Certifications() {
  const { ref, visible } = useReveal();

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Certifications</p>
          <h2 className="section-title">Credentials &amp; <span>learning</span></h2>
        </div>

        <div className={`certs__grid reveal ${visible ? 'visible' : ''}`} ref={ref}>
          {CERTS.map((cert, i) => (
            <a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card card"
              style={{ animationDelay: `${i * 0.06}s` }}
              aria-label={`${cert.name} — ${cert.issuer}`}
            >
              {/* Top row */}
              <div className="cert-card__top">
                <span
                  className="cert-card__icon"
                  style={{ background: `${cert.color}18`, border: `1px solid ${cert.color}30` }}
                  aria-hidden="true"
                >
                  {cert.icon}
                </span>
                <span className="cert-card__arrow" aria-hidden="true">↗</span>
              </div>

              {/* Info */}
              <div className="cert-card__body">
                <h3 className="cert-card__name">{cert.name}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
              </div>

              {/* Footer */}
              <div className="cert-card__footer">
                <span className="cert-card__date">{cert.date}</span>
                <div className="cert-card__bar" style={{ background: cert.color }} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
