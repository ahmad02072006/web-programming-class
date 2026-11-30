import { useState } from "react";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

const categories = ["All", "HTML", "CSS", "JavaScript", "React", "Python"];
const technologyOrder = ["HTML", "CSS", "JavaScript", "React", "Python"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [groupBy, setGroupBy] = useState("technology");
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const groups =
    groupBy === "technology"
      ? technologyOrder
          .map((technology) => ({
            label: technology,
            projects: filteredProjects.filter(
              (project) => project.category === technology,
            ),
          }))
          .filter((group) => group.projects.length > 0)
      : [...new Set(filteredProjects.map((project) => project.week))]
          .sort((a, b) => a - b)
          .map((week) => ({
            label: `Week ${week}`,
            projects: filteredProjects.filter(
              (project) => project.week === week,
            ),
          }));

  return (
    <section
      className="section projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="page-shell">
        <div className="section-heading section-heading-row" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true"></span> Selected
              explorations
            </p>
            <h2 id="projects-title">
              Small steps.
              <br />
              <span className="gradient-text">Real momentum.</span>
            </h2>
          </div>
          <div className="projects-header-links">
            <a
              className="text-link projects-all"
              href="https://ahmad02072006.github.io/portfolio-gallery/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View full gallery <span aria-hidden="true">↗</span>
            </a>
            <a
              className="text-link projects-all"
              href="https://github.com/ahmad02072006"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="project-controls" data-reveal>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                className={`project-filter${selectedCategory === category ? " is-active" : ""}`}
                aria-pressed={selectedCategory === category}
                key={category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div
            className="project-group-toggle"
            role="group"
            aria-label="Group projects by"
          >
            <span>Group by</span>
            {["technology", "week"].map((group) => (
              <button
                type="button"
                className={groupBy === group ? "is-active" : ""}
                aria-pressed={groupBy === group}
                key={group}
                onClick={() => setGroupBy(group)}
              >
                {group === "technology" ? "Technology" : "Week"}
              </button>
            ))}
          </div>
        </div>
        <div className="project-groups">
          {groups.map((group) => (
            <section
              className="project-group"
              key={group.label}
              aria-label={`${group.label} projects`}
            >
              {groupBy === "technology" && (
                <h3 className="project-group-title">{group.label}</h3>
              )}
              <div className="project-grid">
                {group.projects.map((project) => (
                  <ProjectCard project={project} key={project.id} />
                ))}
              </div>
            </section>
          ))}
          {filteredProjects.length === 0 && (
            <p className="project-empty">No projects in this category yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
