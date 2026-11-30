import { useEffect, useState } from "react";
import FilterBar from "./FilterBar";
import ProjectList from "./ProjectList";
import Section from "./Section";
import ProfileCard from "./ProfileCard";
import { weeks } from "./data/weeks";
import { projects } from "./data";
import { reactTasks } from "./data/reactTasks";
import WeekGallery from "./WeekGallery";
import WeekCard from "./WeekCard";
import "./App.css";

const filters = ["All", "HTML/CSS", "React"];
const filterStorageKey = "portfolio-gallery-week-filter";
const allItemsCount = weeks.length + projects.length + reactTasks.length;

function matchesWeek(week, selected, query) {
  const tagMatches = selected === "All" || week.tag === selected;
  const searchTerm = query.trim().toLowerCase();
  const textMatches =
    searchTerm === "" ||
    week.title.toLowerCase().includes(searchTerm) ||
    week.info.toLowerCase().includes(searchTerm);

  return tagMatches && textMatches;
}

function matchesProject(project, selected, query) {
  const techMatches =
    selected === "All" ||
    (selected === "HTML/CSS" &&
      project.tech.some((tech) => tech === "HTML" || tech === "CSS")) ||
    (selected === "React" && project.tech.includes("React"));
  const searchTerm = query.trim().toLowerCase();
  const textMatches =
    searchTerm === "" ||
    project.title.toLowerCase().includes(searchTerm) ||
    project.description.toLowerCase().includes(searchTerm);

  return techMatches && textMatches;
}

function App() {
  const [selected, setSelected] = useState("All");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [filterRestored, setFilterRestored] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const savedFilter = window.localStorage.getItem(filterStorageKey);
    if (filters.includes(savedFilter)) {
      setSelected(savedFilter);
    }
    setFilterRestored(true);
  }, []);

  useEffect(() => {
    if (filterRestored) {
      window.localStorage.setItem(filterStorageKey, selected);
    }
  }, [filterRestored, selected]);

  const visibleWeeks = weeks.filter((week) =>
    matchesWeek(week, selected, query),
  );
  const visibleReactTasks = reactTasks.filter((task) =>
    matchesWeek(task, selected, query),
  );
  const visibleProjects = projects.filter((project) =>
    matchesProject(project, selected, query),
  );

  return (
    <div className="app">
      <header className="hero">
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setDark(!dark)}
        >
          {dark ? "Light mode" : "Dark mode"}
        </button>
        <h1>Ahmad&apos;s Portfolio</h1>
        <p>
          Every week of my Web Programming class, plus my projects, in one place
        </p>
      </header>
      <ProfileCard
        name="Ochilov Akhmadjon"
        role="Web Programming student"
        university="Gachon University"
        skills={["HTML", "CSS", "JavaScript", "React"]}
        available={true}
      />
      <label className="search-label" htmlFor="portfolio-search">
        Search weeks and projects
      </label>
      <input
        id="portfolio-search"
        className="search"
        type="search"
        placeholder="Search by title or details..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <FilterBar options={filters} selected={selected} onSelect={setSelected} />
      <p className="count">
        Showing {visibleWeeks.length + visibleProjects.length} of {allItemsCount}{" "}
        items
      </p>

      <WeekGallery weeks={visibleWeeks} />

      <Section
        title="React Practice Tasks"
        subtitle="Components, state, effects, and forms from the course task directory."
      >
        {visibleReactTasks.length === 0 ? (
          <p className="empty">No React tasks match</p>
        ) : (
          <div className="list">
            {visibleReactTasks.map((task) => (
              <WeekCard key={task.id} week={task} />
            ))}
          </div>
        )}
      </Section>

      <Section title="Projects" subtitle="Things I built beyond the weekly tasks">
        <ProjectList projects={visibleProjects} />
      </Section>

      <footer className="footer">
        © 2026 Ahmad · Web Programming K0126_002 · Built with React + Vite
      </footer>
    </div>
  );
}

export default App;
