import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { featuredProject, filters, getProjectUrl, weeks } from "./data/weeks.js";
import { useCountUp, useTypingEffect } from "./hooks.js";
import { useTheme } from "./context/ThemeContext.jsx";
import ProjectStatus from "./components/ProjectStatus.jsx";
import WeekCard from "./components/WeekCard.jsx";

const FILTER_STORAGE_KEY = "course-portfolio-filter";
const TAGLINE = "Small ideas. Real things on the web.";
const EMAIL = "ochilovaxmadjon298@gmail.com";
const GITHUB = "https://github.com/ahmad02072006";

function readSavedFilter() {
  const savedFilter = window.localStorage.getItem(FILTER_STORAGE_KEY);
  return filters.includes(savedFilter) ? savedFilter : "All";
}

export default function App() {
  const location = useLocation();
  const [filter, setFilter] = useState(readSavedFilter);
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("weeks");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactMessage, setContactMessage] = useState("");
  const { theme, toggleTheme } = useTheme();
  const typedTagline = useTypingEffect(TAGLINE);
  const representedWeeks = new Set(weeks.map((week) => week.number.split(/[ ._]/)[1])).size;
  const [counterRef, completedCount] = useCountUp(representedWeeks);

  useEffect(() => {
    window.localStorage.setItem(FILTER_STORAGE_KEY, filter);
  }, [filter]);

  useEffect(() => {
    const sectionId = location.pathname.slice(1);
    const target = document.getElementById(sectionId);
    if (!target) return undefined;

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  useEffect(() => {
    const sections = ["weeks", "featured", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const filteredWeeks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return weeks.filter((week) => {
      const matchesFilter = filter === "All" || week.category === filter;
      const searchableText = [
        week.number,
        week.title,
        week.description,
        ...week.tags,
        ...week.links.map((link) => link.label)
      ].join(" ").toLowerCase();
      return matchesFilter && (!query || searchableText.includes(query));
    });
  }, [filter, search]);

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setContactMessage("Thanks! Your message is validated here. Use the email link below to send it.");
    form.reset();
    setContact({ name: "", email: "", message: "" });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="hero" id="top">
        <nav className="site-nav shell" aria-label="Main navigation">
          <a className="brand" href="#top">OA<span>.</span></a>
          <div className="nav-links">
            {[
              ["weeks", "Learning trail"],
              ["featured", "Featured"],
              ["about", "About"],
              ["contact", "Contact"]
            ].map(([id, label]) => (
              <a
                href={`#${id}`}
                key={id}
                className={activeSection === id ? "active" : ""}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          </button>
        </nav>

        <div className="hero-content shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Gachon University · Web Programming</p>
            <h1 aria-label={TAGLINE}>
              <span className="typing-text" aria-hidden="true">{typedTagline}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </h1>
            <p className="hero-intro">
              I’m Ochilov Akhmadjon, a web programming student at Gachon University.
              I learn by turning lessons into pages, experiments, and projects that work.
            </p>
            <a className="button button-light" href="#weeks">Explore the weeks <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note" aria-hidden="true">
            <span>LEARNING IN PUBLIC</span>
            <strong>Build.<br />Learn.<br />Repeat.</strong>
            <span className="note-line" />
          </div>
        </div>
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
      </header>

      <main id="main-content">
        <section className="trail-section shell" id="weeks" aria-labelledby="weeks-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">The learning trail</p>
              <h2 id="weeks-title">One week, one new thing to make.</h2>
              <p className="section-copy">From meaningful markup to working apps, each stop adds another tool to the kit.</p>
            </div>
            <div className="counter" ref={counterRef} aria-label={`${completedCount} weeks completed`}>
              <span className="counter-number">{completedCount}</span>
              <span className="counter-label">weeks<br />completed</span>
            </div>
          </div>

          <div className="toolbar">
            <label className="search-field">
              <span className="visually-hidden">Search projects and topics</span>
              <span aria-hidden="true" className="search-icon">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects, topics..."
              />
            </label>
            <div className="filter-list" role="group" aria-label="Filter projects by topic">
              {filters.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={filter === option ? "filter-button selected" : "filter-button"}
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                >
                  {option === "HTML-CSS" ? "HTML / CSS" : option}
                </button>
              ))}
            </div>
          </div>

          <p className="results-count" aria-live="polite">
            Showing {filteredWeeks.length} {filteredWeeks.length === 1 ? "project" : "projects"}
          </p>
          {filteredWeeks.length ? (
            <div className="week-grid">
              {filteredWeeks.map((week, index) => (
                <WeekCard key={week.id} week={week} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <span aria-hidden="true">⌕</span>
              <h3>No projects found</h3>
              <p>Try a different search or choose another filter.</p>
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                Clear search and filters
              </button>
            </div>
          )}
        </section>

        <section className="featured-section shell" id="featured" aria-labelledby="featured-title">
          <div className="featured-card">
            <div className="featured-content">
              <p className="section-kicker">A project in practice</p>
              <h2 id="featured-title">{featuredProject.title}</h2>
              <p>{featuredProject.description}</p>
              <a
                className="button button-light"
                href={getProjectUrl(featuredProject.links[0].href)}
                target="_blank"
                rel="noreferrer"
              >
                Open project <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="atlas-visual" aria-hidden="true">
              <span className="atlas-sun" />
              <span className="atlas-route route-one" />
              <span className="atlas-route route-two" />
              <span className="atlas-pin">✦</span>
              <span className="atlas-label">API ATLAS / 01</span>
            </div>
            <ProjectStatus href={featuredProject.links[0].href} />
          </div>
        </section>

        <section className="about-section shell" id="about" aria-labelledby="about-title">
          <div className="about-mark" aria-hidden="true">OA</div>
          <div className="about-copy">
            <p className="section-kicker">A little about me</p>
            <h2 id="about-title">Learning by making.</h2>
            <p>
              I’m Ochilov Akhmadjon, a web programming student at Gachon University.
              I like taking a new idea from a lesson and giving it a working place on the web.
            </p>
          </div>
        </section>

        <section className="contact-section shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="section-kicker">Say hello</p>
            <h2 id="contact-title">Let’s make something useful.</h2>
            <p>Have a question about my projects or want to connect? Leave a note or reach out directly.</p>
            <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              Your name
              <input
                name="name"
                type="text"
                autoComplete="name"
                value={contact.name}
                onChange={(event) => setContact({ ...contact, name: event.target.value })}
                required
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={contact.email}
                onChange={(event) => setContact({ ...contact, email: event.target.value })}
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="4"
                value={contact.message}
                onChange={(event) => setContact({ ...contact, message: event.target.value })}
                required
                minLength="10"
              />
            </label>
            <button className="button button-primary" type="submit">Validate message <span aria-hidden="true">→</span></button>
            <p className="form-message" role="status" aria-live="polite">{contactMessage}</p>
          </form>
        </section>
      </main>

      <footer className="site-footer shell">
        <a className="brand footer-brand" href="#top">OA<span>.</span></a>
        <p>Built with curiosity · Web Programming</p>
        <div className="footer-links">
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${EMAIL}`}>Email <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </>
  );
}
