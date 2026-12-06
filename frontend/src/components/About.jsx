// About.jsx - Modern Bento Grid About section
export default function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>

      <div className="about-bento-grid">
        {/* Bento Tile 1 (Left): Sleek developer.json Terminal Card */}
        <article className="bento-card bento-terminal terminal-card" data-aos="fade-up">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title">developer.json</span>
          </div>
          <div className="terminal-body">
            <pre>
              <code>
                <span className="code-bracket">&#123;</span>{'\n'}
                {'  '}<span className="code-key">"name"</span>: <span className="code-val">"Sivadinesh R"</span>,{'\n'}
                {'  '}<span className="code-key">"role"</span>: <span className="code-val">"MERN | UI/UX | AWS"</span>,{'\n'}
                {'  '}<span className="code-key">"education"</span>: <span className="code-val">"B.E. CSE (2023–2027)"</span>,{'\n'}
                {'  '}<span className="code-key">"academics"</span>: <span className="code-val">"CGPA: 8.38/10"</span>,{'\n'}
                {'  '}<span className="code-key">"stack"</span>: [<span className="code-val">"MongoDB"</span>, <span className="code-val">"Express"</span>, <span className="code-val">"React"</span>, <span className="code-val">"Node"</span>],{'\n'}
                {'  '}<span className="code-key">"design"</span>: [<span className="code-val">"Figma"</span>, <span className="code-val">"UI/UX"</span>, <span className="code-val">"Prototyping"</span>],{'\n'}
                {'  '}<span className="code-key">"status"</span>: <span className="code-bool">"Open to Opportunities"</span>{'\n'}
                <span className="code-bracket">&#125;</span>
              </code>
            </pre>
          </div>
          <div className="bento-terminal-footer">
            <span className="bento-terminal-lang">JSON</span>
            <span>UTF-8 • LF</span>
          </div>
        </article>

        {/* Bento Tile 2 (Right): Editorial Bio Card */}
        <article className="bento-card bento-bio" data-aos="fade-up" data-aos-delay="100">
          <div className="bento-eyebrow">
            <span className="bento-eyebrow-dot"></span>
            <span>Full-Stack Engineer &amp; UI/UX Designer</span>
          </div>

          <h3 className="bento-headline">
            Engineering scalable <span className="bento-accent">MERN</span> systems with{' '}
            <span className="bento-accent-alt">human-centered</span> design.
          </h3>

          <div className="bento-bio-copy">
            <p>
              I am a passionate <strong>Full Stack MERN Developer</strong> and <strong>UI/UX Designer</strong> with practical experience building scalable web applications and intuitive digital products.
            </p>
            <p>
              Having served as a <strong>UI/UX Design Lead at WebZenith Solutions</strong> and full-stack developer at <strong>TechnoHacks Solutions</strong>, I bridge design systems and reliable software engineering—writing clean, maintainable code with high aesthetic standards.
            </p>
          </div>

          <div className="bento-meta-pills">
            <span className="bento-pill">
              <i className="fas fa-graduation-cap"></i> S.A. Engineering College
            </span>
            <span className="bento-pill">
              <i className="fas fa-cloud"></i> AWS Cloud Enthusiast
            </span>
            <span className="bento-pill bento-pill--live">
              <span className="status-dot-pulse"></span> Open to Opportunities
            </span>
          </div>
        </article>

        {/* Bento Tile 3: Academic Stat */}
        <article className="bento-card bento-stat" data-aos="fade-up" data-aos-delay="120">
          <div className="bento-stat-top">
            <span className="bento-icon-badge"><i className="fas fa-award"></i></span>
            <span className="bento-tag">Academics</span>
          </div>
          <div className="bento-stat-value">
            8.38<span className="bento-stat-unit">/10</span>
          </div>
          <p className="bento-stat-label">B.E. Computer Science CGPA (2023–2027)</p>
        </article>

        {/* Bento Tile 4: Problem Solving Stat */}
        <article className="bento-card bento-stat" data-aos="fade-up" data-aos-delay="180">
          <div className="bento-stat-top">
            <span className="bento-icon-badge bento-icon-badge--alt"><i className="fas fa-code"></i></span>
            <span className="bento-tag">DSA &amp; Logic</span>
          </div>
          <div className="bento-stat-value">
            500<span className="bento-stat-unit">+</span>
          </div>
          <p className="bento-stat-label">Algorithmic &amp; Coding Problems Solved</p>
        </article>

        {/* Bento Tile 5: Pillar — Full-Stack Scalability */}
        <article className="bento-card bento-pillar" data-aos="fade-up" data-aos-delay="240">
          <div className="bento-icon-badge"><i className="fas fa-cubes"></i></div>
          <h4>Full-Stack Scalability</h4>
          <p>Building production-grade MERN architectures with clean RESTful APIs and cloud-ready backends.</p>
        </article>

        {/* Bento Tile 6: Pillar — UI/UX & Performance */}
        <article className="bento-card bento-pillar" data-aos="fade-up" data-aos-delay="300">
          <div className="bento-icon-badge bento-icon-badge--alt"><i className="fas fa-palette"></i></div>
          <h4>UI/UX &amp; Performance</h4>
          <p>Crafting interactive Figma design systems with fast, accessible, pixel-perfect responsive layouts.</p>
        </article>
      </div>
    </section>
  );
}
