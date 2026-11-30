import { useReveal } from "../hooks.js";
import { Link } from "react-router-dom";
import ProjectStatus from "./ProjectStatus.jsx";
import { getProjectUrl } from "../data/weeks.js";

export default function WeekCard({ week, index }) {
  const cardRef = useReveal();
  const projectUrl = getProjectUrl(week.links[0].href);

  return (
    <article className="week-card reveal" ref={cardRef} style={{ "--card-index": index }}>
      <Link
        className="card-open"
        to={`/week/${week.id.replace(/^week-/, "")}`}
        aria-label={`Open ${week.number}: ${week.title}`}
      >
        <span className="week-number">{week.number}</span>
        <span className="card-title">{week.title}</span>
        <span className="card-description">{week.description}</span>
        <span className="card-tags" aria-label="Topics">
          {week.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </span>
        <span className="card-more">Open week <span aria-hidden="true">↗</span></span>
      </Link>
      <div className="card-link-status">
        <span>{week.links.length} {week.links.length === 1 ? "project link" : "project links"}</span>
        <ProjectStatus href={projectUrl} />
      </div>
    </article>
  );
}
