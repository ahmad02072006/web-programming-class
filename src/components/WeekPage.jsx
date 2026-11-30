import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectUrl, weeks } from "../data/weeks.js";
import { useReveal } from "../hooks.js";
import ProjectStatus from "./ProjectStatus.jsx";

const TABS = ["Overview", "What I learned", "Code", "Links"];

function getWeekPosition(week) {
  return Number(week.number.match(/\d+/)?.[0] ?? 0);
}

export default function WeekPage() {
  const { weekId } = useParams();
  const weekIndex = weeks.findIndex((week) => week.id === `week-${weekId}`);
  const week = weeks[weekIndex];
  const [activeTab, setActiveTab] = useState("Overview");
  const [previewLoaded, setPreviewLoaded] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const pageRef = useReveal();
  const copyTimer = useRef(null);
  const projectUrl = week ? getProjectUrl(week.links[0].href) : "";
  const weekNumber = week ? getWeekPosition(week) : 0;
  const progress = Math.min(100, Math.round((weekNumber / 13) * 100));
  const previousWeek = weekIndex > 0 ? weeks[weekIndex - 1] : null;
  const nextWeek = weekIndex >= 0 && weekIndex < weeks.length - 1 ? weeks[weekIndex + 1] : null;

  const updatePreviewStatus = useCallback((status) => {
    if (status === "down") setPreviewError(true);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    return () => window.clearTimeout(copyTimer.current);
  }, [weekId]);

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyMessage("Copied!");
    } catch {
      setCopyMessage("Copy unavailable. Copy the address from your browser.");
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyMessage(""), 2200);
  }

  function handleTabKeyDown(event) {
    const tabs = [...event.currentTarget.parentElement.querySelectorAll('[role="tab"]')];
    const currentIndex = tabs.indexOf(event.target);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  }

  if (!week) {
    return (
      <main className="week-not-found shell">
        <p className="section-kicker">Week not found</p>
        <h1>This week is not in the learning trail.</h1>
        <Link className="button button-primary" to="/">Back to all weeks</Link>
      </main>
    );
  }

  return (
    <main className="week-page-shell">
      <header className="week-page-hero">
        <div className="week-page-hero-inner shell">
          <Link className="week-back-link" to={{ pathname: "/", hash: "#weeks" }}>
            <span aria-hidden="true">←</span> Back to all weeks
          </Link>
          <p className="section-kicker">{week.number}</p>
          <h1>{week.title}</h1>
          <p className="week-page-description">{week.description}</p>
          <ul className="week-page-tags" aria-label="Technology tags">
            {week.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
          </ul>
          <div className="week-progress">
            <div className="week-progress-label">
              <span>Course progress</span>
              <span>{weekNumber} of 13 weeks</span>
            </div>
            <progress value={progress} max="100" aria-label={`Course progress: ${progress}%`} />
          </div>
        </div>
      </header>

      <section className="week-detail shell reveal" ref={pageRef} aria-label={`${week.number} project details`}>
        <div className="week-detail-actions">
          <ProjectStatus href={projectUrl} onStatusChange={updatePreviewStatus} />
          <button className="button button-secondary" type="button" onClick={copyPageLink} aria-label="Copy link to this week">
            Copy link
          </button>
          <span className="copy-message" role="status" aria-live="polite">{copyMessage}</span>
        </div>

        <div className="week-tabs" role="tablist" aria-label={`${week.number} sections`}>
          {TABS.map((tab) => (
            <button
              key={tab}
              id={`tab-${tab.toLowerCase().replaceAll(" ", "-")}`}
              className="week-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls="week-tab-panel"
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={handleTabKeyDown}
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          className="week-tab-panel"
          id="week-tab-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.toLowerCase().replaceAll(" ", "-")}`}
          tabIndex="0"
        >
          {activeTab === "Overview" && (
            <div className="week-overview">
              <div>
                <p className="section-kicker">Overview</p>
                <h2>{week.title}</h2>
                <p>{week.description}</p>
                <a className="button button-primary" href={projectUrl} target="_blank" rel="noreferrer">
                  Open in new tab <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className={`week-preview${previewLoaded && !previewError ? " is-loaded" : ""}`}>
                {!previewLoaded && !previewError && <div className="preview-skeleton" aria-label="Project preview loading" />}
                {previewError ? (
                  <div className="preview-fallback" role="status">
                    <h3>Preview unavailable</h3>
                    <p>This project could not be loaded here. You can still open it in a new tab.</p>
                    <a href={projectUrl} target="_blank" rel="noreferrer">Open project <span aria-hidden="true">↗</span></a>
                  </div>
                ) : (
                  <iframe
                    title={`${week.number}: ${week.title} project preview`}
                    src={projectUrl}
                    loading="lazy"
                    onLoad={() => setPreviewLoaded(true)}
                    onError={() => setPreviewError(true)}
                  />
                )}
              </div>
            </div>
          )}

          {activeTab === "What I learned" && (
            <section aria-labelledby="learned-title">
              <p className="section-kicker">Takeaways</p>
              <h2 id="learned-title">What I learned</h2>
              <ul className="learned-list">
                {week.learned.map((lesson) => <li key={lesson}>{lesson}</li>)}
              </ul>
            </section>
          )}

          {activeTab === "Code" && (
            <section aria-labelledby="code-title">
              <p className="section-kicker">A small example</p>
              <h2 id="code-title">Code</h2>
              {week.code ? (
                <pre className="week-code"><code>{week.code}</code></pre>
              ) : (
                <p className="week-code-note">This week is provided as a PDF, so there is no project source code to preview.</p>
              )}
            </section>
          )}

          {activeTab === "Links" && (
            <section aria-labelledby="links-title">
              <p className="section-kicker">Project links</p>
              <h2 id="links-title">Open a project</h2>
              <ul className="week-project-links">
                {week.links.map((link) => {
                  const href = getProjectUrl(link.href);
                  return (
                    <li key={link.href}>
                      <a href={href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a>
                      <ProjectStatus href={href} />
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <nav className="week-pagination" aria-label="Week navigation">
          {previousWeek ? (
            <Link to={`/week/${previousWeek.id.replace(/^week-/, "")}`}>
              <span>← Previous</span>
              <strong>{previousWeek.number}: {previousWeek.title}</strong>
            </Link>
          ) : <span aria-hidden="true" />}
          {nextWeek ? (
            <Link className="next-week" to={`/week/${nextWeek.id.replace(/^week-/, "")}`}>
              <span>Next →</span>
              <strong>{nextWeek.number}: {nextWeek.title}</strong>
            </Link>
          ) : <span aria-hidden="true" />}
        </nav>
      </section>
    </main>
  );
}
