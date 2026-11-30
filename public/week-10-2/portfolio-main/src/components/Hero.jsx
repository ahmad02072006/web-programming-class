import profileImage from "../../assets/profile.jpg";

const cvUrl = `${import.meta.env.BASE_URL}akhmadjon-cv.pdf`;

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-orbit hero-orbit-one" aria-hidden="true"></div>
      <div className="hero-orbit hero-orbit-two" aria-hidden="true"></div>
      <div className="hero-inner page-shell">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            Computer Engineering · Uzbekistan
          </p>
          <h1 id="hero-title">
            Ochilov
            <br />
            <span className="gradient-text">Akhmadjon</span>
          </h1>
          <p className="hero-role">
            Aspiring AI Engineer <span aria-hidden="true">/</span> Data Scientist
          </p>
          <p className="hero-description">
            Curious about how intelligent systems work. I’m building my
            foundations in computer engineering, Python, and data — one
            thoughtful project at a time.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work{" "}
              <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="button button-quiet" href="#about">
              About me{" "}
              <span className="button-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a className="button button-cv" href={cvUrl} download>
              Download CV{" "}
              <span className="download-icon" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
          <div className="hero-meta">
            <span className="availability">
              <span className="availability-dot" aria-hidden="true"></span>
              Always learning, always building
            </span>
            <span className="meta-divider" aria-hidden="true"></span>
            <a href="mailto:ochilovaxmadjon298@gmail.com">
              ochilovaxmadjon298@gmail.com
            </a>
          </div>
        </div>
        <div className="hero-visual" data-reveal data-reveal-delay="150">
          <div className="visual-orbit orbit-a" aria-hidden="true"></div>
          <div className="visual-orbit orbit-b" aria-hidden="true"></div>
          <div className="visual-cross cross-one" aria-hidden="true">
            +
          </div>
          <div className="visual-cross cross-two" aria-hidden="true">
            +
          </div>
          <div className="portrait-frame">
            <div className="portrait-topline">
              <span>PROFILE_01</span>
              <span>UZ · 2026</span>
            </div>
            <img
              className="portrait"
              src={profileImage}
              alt="Portrait of Ochilov Akhmadjon"
            />
            <div className="portrait-scan" aria-hidden="true"></div>
            <div className="portrait-caption">
              <span className="caption-index">01 / 04</span>
              <span className="caption-label">
                Building toward
                <br />
                <strong>intelligent futures.</strong>
              </span>
              <span className="caption-spark" aria-hidden="true">
                ✳
              </span>
            </div>
          </div>
          <div className="float-chip chip-ai">
            <span className="chip-pulse" aria-hidden="true"></span> AI &amp; DATA
          </div>
          <div className="float-chip chip-python">
            <span className="python-symbol" aria-hidden="true">
              Py
            </span>{" "}
            Python
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-line" aria-hidden="true"></span> Scroll to
        explore
      </a>
      <span className="hero-index" aria-hidden="true">
        01 — 06
      </span>
    </section>
  );
}
