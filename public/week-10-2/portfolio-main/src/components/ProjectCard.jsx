import { useEffect, useRef } from "react";

function ProjectArt({ image }) {
  switch (image) {
    case "terminal":
      return (
        <div className="project-art art-terminal" aria-hidden="true">
          <span className="terminal-dot"></span>
          <span className="terminal-dot"></span>
          <span className="terminal-dot"></span>
          <div className="terminal-code">
            <span>&gt;</span> learning_in_public()
            <div className="terminal-line"></div>
            <div className="terminal-line short"></div>
            <div className="terminal-line medium"></div>
          </div>
        </div>
      );
    case "data":
      return (
        <div className="project-art art-data" aria-hidden="true">
          <span className="data-orbit orbit-one"></span>
          <span className="data-orbit orbit-two"></span>
          <span className="data-core"></span>
          <span className="data-point point-one"></span>
          <span className="data-point point-two"></span>
          <span className="data-point point-three"></span>
        </div>
      );
    case "web":
      return (
        <div className="project-art art-web" aria-hidden="true">
          <div className="web-window">
            <div className="web-window-bar">
              <span></span>
              <span></span>
              <span></span>
              <i>my-work.html</i>
            </div>
            <div className="web-window-content">
              <div className="web-sidebar"></div>
              <div className="web-page">
                <b></b>
                <span></span>
                <span></span>
                <div></div>
              </div>
            </div>
          </div>
          <span className="web-badge">&lt;/&gt;</span>
        </div>
      );
    case "book":
      return (
        <div className="project-art art-book" aria-hidden="true">
          <div className="book-search-panel">
            <div className="book-search-title">
              <span></span>
              <b>Find your next read</b>
            </div>
            <div className="book-search-input">
              <span>⌕</span> Search books...
            </div>
            <div className="book-shelf">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <div className="book-shelf-line"></div>
          </div>
          <span className="book-spark">✳</span>
        </div>
      );
    case "intro":
      return (
        <div className="project-art art-intro" aria-hidden="true">
          <div className="intro-orbit intro-orbit-one"></div>
          <div className="intro-orbit intro-orbit-two"></div>
          <div className="intro-title">
            <span>WEEK 09 / WEB PROGRAMMING</span>
            <strong>
              hello<span>.</span>
            </strong>
            <i>the beginning of something</i>
          </div>
          <span className="intro-star">✳</span>
        </div>
      );
    default:
      return null;
  }
}

export default function ProjectCard({ project }) {
  const card = useRef(null);

  useEffect(() => {
    const element = card.current;
    if (!element) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!("IntersectionObserver" in window) || reducedMotion) {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="project-card" data-reveal ref={card}>
      <div className="project-card-head">
        <span className="project-type">{project.label}</span>
        <span className="project-week">Week {project.week}</span>
        <span className="project-open" aria-hidden="true">
          ↗
        </span>
      </div>
      <ProjectArt image={project.image} />
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live {project.title} project
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View {project.title} source on GitHub
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
