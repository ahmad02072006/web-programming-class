import { useReveal } from "../hooks.js";
import ProjectStatus from "./ProjectStatus.jsx";

export default function WeekCard({ week, onOpen, index }) {
  const cardRef = useReveal();

  return (
    <article className="week-card reveal" ref={cardRef} style={{ "--card-index": index }}>
      <button
        className="card-open"
        type="button"
        onClick={() => onOpen(week)}
        aria-label={`View details for ${week.number}: ${week.title}`}
      >
        <span className="week-number">{week.number}</span>
        <span className="card-title">{week.title}</span>
        <span className="card-description">{week.description}</span>
        <span className="card-tags" aria-label="Topics">
          {week.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </span>
        <span className="card-more">View details <span aria-hidden="true">↗</span></span>
      </button>
      <div className="card-link-status">
        <span>{week.links.length} {week.links.length === 1 ? "project link" : "project links"}</span>
        <ProjectStatus href={week.links[0].href} />
      </div>
    </article>
  );
}
