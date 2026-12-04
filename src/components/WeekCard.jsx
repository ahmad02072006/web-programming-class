import { useReveal } from "../hooks.js";
import { Link } from "react-router-dom";
import ProjectStatus from "./ProjectStatus.jsx";
import { getProjectUrl } from "../data/weeks.js";

export default function WeekCard({ week, index }) {
  const cardRef = useReveal();
  const projectUrl = getProjectUrl(week.links[0].href);
  const isApiWeek = week.id === "week-14-1";
  const CardLink = week.openDirectly ? "a" : Link;
  const cardLinkProps = week.openDirectly
    ? { href: projectUrl }
    : { to: `/week/${week.id.replace(/^week-/, "")}` };

  return (
    <article className={`week-card reveal${isApiWeek ? " week-card-api" : ""}`} ref={cardRef} style={{ "--card-index": index }}>
      <CardLink
        className="card-open"
        {...cardLinkProps}
        aria-label={`Open ${week.number}: ${week.title}`}
      >
        {isApiWeek && (
          <span className="api-card-visual" aria-hidden="true">
            <span className="api-orbit api-orbit-one" />
            <span className="api-orbit api-orbit-two" />
            <span className="api-card-core">API</span>
            <span className="api-node api-node-one" />
            <span className="api-node api-node-two" />
            <span className="api-node api-node-three" />
          </span>
        )}
        <span className="week-number">{week.number}</span>
        <span className="card-title">{week.title}</span>
        <span className="card-description">{week.description}</span>
        <span className="card-tags" aria-label="Topics">
          {week.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </span>
        <span className="card-more">Open week <span aria-hidden="true">↗</span></span>
      </CardLink>
      <div className="card-link-status">
        <span>{week.links.length} {week.links.length === 1 ? "project link" : "project links"}</span>
        <ProjectStatus href={projectUrl} />
      </div>
    </article>
  );
}
