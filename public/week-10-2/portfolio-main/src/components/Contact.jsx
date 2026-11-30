export default function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-glow" aria-hidden="true"></div>
      <div className="page-shell contact-inner" data-reveal>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true"></span> The next idea
          starts here
        </p>
        <h2 id="contact-title">
          Let’s build
          <br />
          <span className="gradient-text">what’s next.</span>
        </h2>
        <p className="contact-copy">
          Interested in technology, data, or a good learning opportunity? I’d be
          glad to hear from you.
        </p>
        <a
          className="button button-primary contact-button"
          href="mailto:ochilovaxmadjon298@gmail.com"
        >
          Say hello{" "}
          <span className="button-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <div className="contact-links">
          <a
            href="https://github.com/ahmad02072006"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
