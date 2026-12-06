// Journey.jsx - Modern Bento Experience & Education section with icons
import { useState } from 'react';
import { JOURNEY_EXPERIENCE, JOURNEY_EDUCATION } from '../data/portfolioData';

const BADGE_ICONS = {
  Figma: 'fab fa-figma',
  'UI/UX': 'fas fa-palette',
  Prototyping: 'fas fa-bezier-curve',
  MongoDB: 'fas fa-leaf',
  Express: 'fas fa-server',
  React: 'fab fa-react',
  'Node.js': 'fab fa-node-js',
  'Computer Science': 'fas fa-laptop-code',
};

function getBadgeIcon(badge) {
  if (BADGE_ICONS[badge]) return BADGE_ICONS[badge];
  if (badge.startsWith('CGPA')) return 'fas fa-award';
  if (badge.startsWith('HSC')) return 'fas fa-medal';
  if (badge.startsWith('SSLC')) return 'fas fa-certificate';
  return 'fas fa-tag';
}

export default function Journey() {
  const [activeTab, setActiveTab] = useState('experience');

  const tabs = [
    { id: 'experience', label: 'Experience', icon: 'fas fa-briefcase' },
    { id: 'education', label: 'Education', icon: 'fas fa-graduation-cap' },
  ];

  const currentItems =
    activeTab === 'experience' ? JOURNEY_EXPERIENCE : JOURNEY_EDUCATION;

  return (
    <section id="journey" className="journey-section">
      <h2 className="section-title">Experience &amp; Education</h2>
      <p className="journey-bento-subtitle">
        A timeline of my professional career and academic milestones
      </p>

      <div className="journey-bento-container">
        {/* Interactive Filter Pill Bar */}
        <div className="skills-filter-bar" role="tablist" aria-label="Filter experience and education" data-aos="fade-up">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`skills-filter-pill ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Bento Cards Grid */}
        <div className="journey-bento-grid">
          {currentItems.map((item, index) => (
            <article
              key={`${item.org}-${item.role}`}
              className={`bento-card journey-bento-card ${item.isEdu ? 'is-edu' : 'is-exp'}`}
              data-aos="fade-up"
              data-aos-delay={index * 70}
            >
              <div className="journey-bento-top">
                <div className="journey-bento-id">
                  <div className={`journey-bento-logo ${item.isEdu ? 'edu' : ''}`}>
                    {item.logo}
                  </div>
                  <span className={`journey-type-pill ${item.isEdu ? 'edu' : ''}`}>
                    <i
                      className={`fas ${
                        item.isEdu
                          ? item.logo === 'DV'
                            ? 'fa-school'
                            : 'fa-graduation-cap'
                          : 'fa-briefcase'
                      }`}
                    ></i>
                    <span>{item.isEdu ? 'Education' : 'Experience'}</span>
                  </span>
                </div>

                <span className="journey-date-pill">
                  <i className="fas fa-calendar-alt"></i>
                  <span>{item.date}</span>
                </span>
              </div>

              <div className="journey-bento-heading">
                <h4>{item.role}</h4>
                <p className="journey-bento-org">
                  <i className={`fas ${item.isEdu ? 'fa-university' : 'fa-building'}`}></i>
                  <span>{item.org}</span>
                </p>
              </div>

              {item.details ? (
                <ul className="journey-bento-list">
                  {item.details.map((detail, dIndex) => (
                    <li key={dIndex}>
                      <i className="fas fa-check-circle"></i>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="journey-bento-desc">{item.description}</p>
              )}

              <div className="journey-bento-badges">
                {item.badges.map((badge, bIndex) => (
                  <span
                    key={bIndex}
                    className={`journey-chip ${
                      bIndex === item.isSuccessBadgeIndex ? 'highlight' : ''
                    }`}
                  >
                    <i className={getBadgeIcon(badge)}></i>
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
