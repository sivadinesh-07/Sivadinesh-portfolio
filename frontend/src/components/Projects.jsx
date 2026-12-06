// Projects.jsx - Modern Bento Featured Projects showcase with tech icons
import { useState, useEffect } from 'react';
import { PROJECTS } from '../data/portfolioData';

const TECH_ICONS = {
  Figma: 'fab fa-figma',
  'UI/UX Design': 'fas fa-palette',
  Wireframing: 'fas fa-drafting-compass',
  Prototyping: 'fas fa-bezier-curve',
  MongoDB: 'fas fa-leaf',
  'Express.js': 'fas fa-server',
  React: 'fab fa-react',
  'Node.js': 'fab fa-node-js',
};

function getProjectTabIcon(proj) {
  if (proj.isDesign) return 'fab fa-figma';
  if (proj.title.toLowerCase().includes('disaster')) return 'fas fa-hands-helping';
  if (proj.title.toLowerCase().includes('campus')) return 'fas fa-university';
  return 'fas fa-code';
}

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(0);
  const [swapDirection, setSwapDirection] = useState('next');
  const [touchStart, setTouchStart] = useState(null);

  const totalPages = PROJECTS.length;
  const activeProject = PROJECTS[currentPage];

  const goToPage = (index) => {
    if (index === currentPage) return;
    setSwapDirection(index > currentPage ? 'next' : 'prev');
    setCurrentPage(index);
  };

  const handlePrev = () => {
    setSwapDirection('prev');
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setSwapDirection('next');
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const distance = touchStart - e.changedTouches[0].clientX;
    if (distance > 50) handleNext();
    else if (distance < -50) handlePrev();
    setTouchStart(null);
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      <p className="journey-bento-subtitle">
        Explore my latest work — switch projects or use keyboard arrows &lt; &gt;
      </p>

      <div className="projects-bento-container">
        {/* Project Selector Pills (no All button) */}
        <div className="skills-filter-bar" role="tablist" aria-label="Select featured project" data-aos="fade-up">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.title}
              type="button"
              role="tab"
              aria-selected={idx === currentPage}
              className={`skills-filter-pill ${idx === currentPage ? 'active' : ''}`}
              onClick={() => goToPage(idx)}
            >
              <i className={getProjectTabIcon(proj)}></i>
              <span>{proj.title.split(' (')[0].split(' - ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Bento Showcase Stage */}
        <div
          className="projects-bento-stage"
          data-aos="fade-up"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <article key={currentPage} className={`bento-card project-bento-card swap-${swapDirection}`}>
            {/* Left: Browser Preview Frame */}
            <div className="project-bento-media">
              <div className="browser-mockup">
                <div className="browser-header">
                  <div className="browser-dots">
                    <span className="dot-btn red"></span>
                    <span className="dot-btn yellow"></span>
                    <span className="dot-btn green"></span>
                  </div>
                  <span className="browser-address">
                    <i className="fas fa-lock" style={{ marginRight: '6px', fontSize: '0.7rem', opacity: 0.7 }}></i>
                    {activeProject.isDesign
                      ? 'figma.com/@sivadinesh/design'
                      : 'https://' + activeProject.title.toLowerCase().replace(/[^a-z0-9]/g, '') + '.app'}
                  </span>
                </div>
                <div className="project-bento-img-wrap">
                  <img src={activeProject.image} alt={`${activeProject.title} Preview`} />
                </div>
              </div>
            </div>

            {/* Right: Project Details */}
            <div className="project-bento-body">
              <div className="project-bento-meta-row">
                <span className="journey-type-pill">
                  <i className={getProjectTabIcon(activeProject)}></i>
                  <span>{activeProject.meta}</span>
                </span>
                <span className="journey-date-pill">
                  <i className="fas fa-folder-open"></i>
                  <span>0{currentPage + 1} / 0{totalPages}</span>
                </span>
              </div>

              <h3 className="project-bento-title">{activeProject.title}</h3>
              <p className="project-bento-desc">{activeProject.desc}</p>

              <ul className="journey-bento-list">
                {activeProject.highlights.map((highlight, hIndex) => (
                  <li key={hIndex}>
                    <i className="fas fa-check-circle"></i>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="journey-bento-badges">
                {activeProject.tech.map((techItem) => (
                  <span key={techItem} className="journey-chip">
                    <i className={TECH_ICONS[techItem] || 'fas fa-code'}></i>
                    <span>{techItem}</span>
                  </span>
                ))}
              </div>

              <div className="project-bento-actions">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-bento-btn primary"
                >
                  <i className={activeProject.isDesign ? 'fab fa-figma' : 'fab fa-github'}></i>
                  <span>{activeProject.isDesign ? 'Design Prototype' : 'Source Code'}</span>
                </a>
                <a
                  href={activeProject.demo}
                  target={activeProject.demo !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="project-bento-btn secondary"
                >
                  <i className="fas fa-external-link-alt"></i>
                  <span>{activeProject.isDesign ? 'Live Prototype' : 'Live Demo'}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Navigation Footer Controls */}
          <div className="project-bento-nav">
            <button
              type="button"
              className="skills-filter-pill"
              onClick={handlePrev}
              aria-label="Previous Project"
            >
              <i className="fas fa-arrow-left"></i>
              <span>Previous</span>
            </button>

            <div className="project-page-dots-wrap">
              {PROJECTS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  className={`project-page-dot ${dotIdx === currentPage ? 'active' : ''}`}
                  onClick={() => goToPage(dotIdx)}
                  aria-label={`Go to project ${dotIdx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="skills-filter-pill"
              onClick={handleNext}
              aria-label="Next Project"
            >
              <span>Next</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
