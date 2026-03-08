import React from 'react';
import useReveal from '../hooks/useReveal';
import './Certifications.css';

const CERTS = [
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2023',
    icon: '🔐',
    color: '#1ba0d7',
    url: 'https://www.credly.com/badges/96838e3f-2d1a-45ef-8eb5-fe62b7253e16/public_url',
  },
  {
    name: 'Python Deep Learning for Beginners',
    issuer: 'Infosys Springboard',
    date: 'Jun 2023',
    icon: '🐍',
    color: '#3776ab',
    url: 'https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_0133013289933864969653_shared/1-c2f559ca-1a93-492a-accb-3e071effc1fe.pdf',
  },
  {
    name: 'Multiplatform Mobile App Development with React Native (with Honors)',
    issuer: 'Hong Kong University of Science and Technology',
    date: 'Oct 2020',
    icon: '📱',
    color: '#61dafb',
    url: 'https://www.coursera.org/account/accomplishments/certificate/MARLPRWXBMR2',
  },
  {
    name: 'Managing Big Data with MySQL',
    issuer: 'Duke University | Coursera',
    date: 'Oct 2020',
    icon: '🗄️',
    color: '#00758f',
    url: 'https://www.coursera.org/account/accomplishments/certificate/QFZUBENWQLUU',
  },
  {
    name: 'Financial Markets (with Honors)',
    issuer: 'Yale University | Coursera',
    date: 'Sep 2020',
    icon: '📈',
    color: '#00356b',
    url: 'https://www.coursera.org/account/accomplishments/certificate/HSMSC4FDJ8Q7',
  },
  {
    name: 'HTML, CSS, and Javascript for Web Developers',
    issuer: 'Johns Hopkins University | Coursera',
    date: 'Sep 2020',
    icon: '🌐',
    color: '#f16529',
    url: 'https://www.coursera.org/account/accomplishments/certificate/5N4X37C2MND6',
  },
];

export default function Certifications() {
  const { ref, visible } = useReveal();

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Certifications</p>
          <h2 className="section-title">Certifications &amp; <span>Courses</span></h2>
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
