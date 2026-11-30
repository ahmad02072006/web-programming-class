export default function About() {
  return (
    <section
      className="section about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="page-shell about-grid">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span> A little
            about me
          </p>
          <h2 id="about-title">
            Curiosity is
            <br />
            my <span className="gradient-text">starting point.</span>
          </h2>
        </div>
        <div className="about-copy" data-reveal data-reveal-delay="100">
          <p className="about-lead">
            I’m a Computer Engineering student from Uzbekistan with a growing
            interest in the ideas behind data and intelligent systems.
          </p>
          <p>
            Right now, I’m learning by doing: working with Python for data
            analysis and machine learning, exploring databases, and building a
            broader foundation in technology. I value steady progress, clear
            thinking, and turning new concepts into practical projects.
          </p>
          <a className="text-link" href="#journey">
            Get to know me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="about-strip page-shell" data-reveal>
        <div className="strip-item">
          <span className="strip-number">01</span>
          <span>
            Learn
            <br />
            <strong>with intent</strong>
          </span>
        </div>
        <div className="strip-item">
          <span className="strip-number">02</span>
          <span>
            Build
            <br />
            <strong>by doing</strong>
          </span>
        </div>
        <div className="strip-item">
          <span className="strip-number">03</span>
          <span>
            Think
            <br />
            <strong>in systems</strong>
          </span>
        </div>
        <div className="strip-note">
          A work in progress,
          <br />
          by design <span aria-hidden="true">↗</span>
        </div>
      </div>
    </section>
  );
}
