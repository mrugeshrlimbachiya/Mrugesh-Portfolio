import React from 'react';
import useReveal from '../hooks/useReveal';
import './Skills.css';

const SKILL_GROUPS = [
  {
    category: 'Backend',
    icon:     '⚙️',
    color:    '#8fb483',
    skills:   [
      { name: 'Java',         level: 90 },
      { name: 'Spring Boot',  level: 88 },
      { name: 'Spring WebFlux', level: 78 },
      { name: 'Microservices', level: 82 },
      { name: 'REST APIs',    level: 92 },
      { name: 'GraphQL',      level: 70 },
      { name: 'Python',       level: 72 },
      { name: 'Django',       level: 65 },
    ],
  },
  {
    category: 'Frontend & Mobile',
    icon:     '📱',
    color:    '#a78bfa',
    skills:   [
      { name: 'Android (Java/Kotlin)', level: 85 },
      { name: 'React',        level: 75 },
      { name: 'Angular',      level: 68 },
      { name: 'TypeScript',   level: 72 },
      { name: 'Jetpack Compose', level: 70 },
    ],
  },
  {
    category: 'Databases & Cloud',
    icon:     '☁️',
    color:    '#34d399',
    skills:   [
      { name: 'MySQL',        level: 85 },
      { name: 'PostgreSQL',   level: 82 },
      { name: 'SQL Server',   level: 78 },
      { name: 'AWS (EC2/S3/RDS/IAM)', level: 80 },
      { name: 'Azure',        level: 70 },
      { name: 'Redis',        level: 72 },
    ],
  },
  {
    category: 'Tools & DevOps',
    icon:     '🛠️',
    color:    '#fb923c',
    skills:   [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker',       level: 78 },
      { name: 'Maven',        level: 85 },
      { name: 'Gradle',       level: 78 },
      { name: 'Postman',      level: 90 },
      { name: 'SonarQube',    level: 75 },
      { name: 'JIRA',         level: 80 },
    ],
  },
];

function SkillBar({ name, level, color, visible, index }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level" style={{ color }}>
          {level}%
        </span>
      </div>

      <div
        className="skill-bar__track"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          className="skill-bar__fill"
          style={{
            width: visible ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            transitionDelay: `${index * 0.05}s`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Skills</p>
          <h2 className="section-title">Tech I <span>work with</span></h2>
        </div>

        <div className={`skills__grid reveal ${visible ? 'visible' : ''}`} ref={ref}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skills__group card">
              <div className="skills__group-header">
                <span className="skills__group-icon">{group.icon}</span>
                <h3 className="skills__group-title" style={{ color: group.color }}>
                  {group.category}
                </h3>
              </div>
              <div className="skills__bars">
                {group.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={group.color}
                    visible={visible}
                    index={i}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags cloud */}
        <div className="skills__tags-section">
          <p className="skills__tags-label">Also familiar with</p>
          <div className="skills__tags-cloud">
            {['Spring Security','OAuth2','JWT','JPA/Hibernate','WebSockets','Kafka',
              'RabbitMQ','CI/CD','GitHub Actions','Nginx','Linux','Bash Scripting',
              'JUnit 5','Mockito','Retrofit','OkHttp','Gson','Firebase'].map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
