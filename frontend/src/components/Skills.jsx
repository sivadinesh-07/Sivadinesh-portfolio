// Skills.jsx - Modern Interactive Bento Skills & Languages section
import { useState } from 'react';
import { TECHNICAL_SKILLS, SOFT_SKILLS, LANGUAGES } from '../data/portfolioData';

const SKILL_ICONS = {
  Java: 'fab fa-java',
  'C Language': 'fas fa-terminal',
  JavaScript: 'fab fa-js-square',
  'HTML5 / CSS3': 'fab fa-html5',
  React: 'fab fa-react',
  Bootstrap: 'fab fa-bootstrap',
  'Node.js / Express': 'fab fa-node-js',
  MongoDB: 'fas fa-leaf',
  SQL: 'fas fa-database',
  Figma: 'fab fa-figma',
  WordPress: 'fab fa-wordpress',
  'Git & GitHub': 'fab fa-git-alt',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { label: 'All', icon: 'fas fa-layer-group' },
    ...TECHNICAL_SKILLS.map((item) => ({ label: item.category, icon: item.icon })),
  ];
  const visibleTechSkills =
    activeCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((item) => item.category === activeCategory);

  return (
    <section id="skills" className="skills-bento-section" data-aos="fade-up">
      <h2 className="section-title">Skills &amp; Languages</h2>

      <div className="skills-bento-container">
        {/* Interactive Filter Pill Bar */}
        <div className="skills-filter-bar" role="tablist" aria-label="Filter technical skills">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.label}
              className={`skills-filter-pill ${activeCategory === cat.label ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.label)}
            >
              <i className={cat.icon}></i>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Technical Expertise Bento Grid */}
        <div className={`skills-tech-bento ${activeCategory !== 'All' ? 'is-filtered' : ''}`}>
          {visibleTechSkills.map((categoryItem, index) => (
            <article
              key={categoryItem.category}
              className="bento-card skills-tech-tile"
              data-aos="fade-up"
              data-aos-delay={index * 60}
            >
              <div className="skills-tile-header">
                <div className="skills-tile-title-wrap">
                  <span className="bento-icon-badge">
                    <i className={categoryItem.icon}></i>
                  </span>
                  <div>
                    <h4>{categoryItem.category}</h4>
                    <span className="skills-count-label">
                      {categoryItem.skills.length} Core Technologies
                    </span>
                  </div>
                </div>
                <span className="skills-tile-index">0{index + 1}</span>
              </div>

              <div className="skills-chip-grid">
                {categoryItem.skills.map((skill) => (
                  <div key={skill.name} className="skill-pill-card">
                    <div className="skill-pill-top">
                      <span className="skill-pill-label">
                        <i className={`${SKILL_ICONS[skill.name] || 'fas fa-code'} skill-pill-icon`}></i>
                        <span className="skill-pill-name">{skill.name}</span>
                      </span>
                      <span className="skill-pill-pct">{skill.level}</span>
                    </div>
                    <div className="skill-meter-track">
                      <div
                        className="skill-meter-fill"
                        style={{ width: skill.level }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Asymmetric Bento Row: Soft Skills (7) + Spoken Languages (5) */}
        <div className="skills-bottom-bento">
          {/* Soft Skills Tile */}
          <article className="bento-card skills-soft-tile" data-aos="fade-up">
            <div className="skills-tile-header">
              <div className="skills-tile-title-wrap">
                <span className="bento-icon-badge">
                  <i className="fas fa-user-check"></i>
                </span>
                <div>
                  <h4>Soft Skills</h4>
                  <span className="skills-count-label">Leadership &amp; Collaboration</span>
                </div>
              </div>
            </div>

            <div className="skills-soft-bento-grid">
              {SOFT_SKILLS.map((skill) => (
                <div key={skill.name} className="soft-bento-item">
                  <span className="soft-bento-icon">
                    <i className={skill.icon}></i>
                  </span>
                  <span className="soft-bento-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Spoken Languages Tile */}
          <article className="bento-card skills-lang-tile" data-aos="fade-up" data-aos-delay="100">
            <div className="skills-tile-header">
              <div className="skills-tile-title-wrap">
                <span className="bento-icon-badge bento-icon-badge--alt">
                  <i className="fas fa-language"></i>
                </span>
                <div>
                  <h4>Spoken Languages</h4>
                  <span className="skills-count-label">Communication Fluency</span>
                </div>
              </div>
            </div>

            <div className="skills-lang-stack">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="lang-bento-row">
                  <div className="lang-bento-info">
                    <span className="lang-bento-icon">
                      <i
                        className={`fas ${
                          lang.dots === lang.activeDots ? 'fa-globe-asia' : 'fa-globe-americas'
                        }`}
                      ></i>
                    </span>
                    <div>
                      <h5>{lang.name}</h5>
                      <span>{lang.proficiency}</span>
                    </div>
                  </div>

                  <div className="lang-signal-bars" aria-label={`${lang.activeDots} of ${lang.dots}`}>
                    {Array.from({ length: lang.dots }).map((_, dotIndex) => (
                      <span
                        key={dotIndex}
                        className={`signal-bar ${dotIndex < lang.activeDots ? 'active' : ''}`}
                        style={{ height: `${10 + dotIndex * 4}px` }}
                      ></span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
