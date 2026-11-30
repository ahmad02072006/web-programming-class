export default function Journey() {
  return (
    <section
      className="section journey-section"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="page-shell">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span> The path
            so far
          </p>
          <h2 id="journey-title">
            Foundations for
            <br />
            <span className="gradient-text">what comes next.</span>
          </h2>
        </div>
        <div className="journey-grid">
          <article className="journey-card" id="education" data-reveal>
            <div className="journey-card-top">
              <span className="journey-label">EDUCATION</span>
              <span className="journey-icon" aria-hidden="true">
                ✳
              </span>
            </div>
            <div className="journey-marker">
              <span aria-hidden="true"></span>
            </div>
            <p className="journey-period">IN PROGRESS</p>
            <h3>Computer Engineering</h3>
            <p>
              Building a foundation in computer engineering while developing an
              independent focus on Python, data analysis, and machine learning.
            </p>
            <span className="journey-status">
              <span className="availability-dot" aria-hidden="true"></span>{" "}
              Currently studying
            </span>
          </article>
          <article
            className="journey-card"
            id="experience"
            data-reveal
            data-reveal-delay="100"
          >
            <div className="journey-card-top">
              <span className="journey-label">EXPERIENCE</span>
              <span
                className="journey-icon journey-icon-blue"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>
            <div className="journey-marker">
              <span aria-hidden="true"></span>
            </div>
            <p className="journey-period">COURSEWORK &amp; PERSONAL WORK</p>
            <h3>Learning through projects</h3>
            <p>
              Putting new skills into practice through coursework repositories
              and a growing collection of Python projects.
            </p>
            <a className="text-link journey-link" href="#projects">
              See selected projects <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
