import React, { useState } from 'react';
import { HashRouter, Link, Navigate, Route, Routes, useLocation, useParams } from '../lib/router.js';
import useFetch from '../hooks/useFetch.js';
import { Spinner, ErrorMessage } from './common.jsx';

export const USERNAME = 'ahmad02072006';
const API = 'https://api.github.com';
const FILTERS = ['All', 'JavaScript', 'CSS', 'Python', 'HTML'];

function ProjectCard({ repo }) {
  return (
    <article className="panel repo">
      <h3><Link to={`/projects/${encodeURIComponent(repo.name)}`}>{repo.name}</Link></h3>
      <p>{repo.description || 'No description yet.'}</p>
      <div className="chips">
        {repo.language && <span className="badge hot">{repo.language}</span>}
        <span className="badge">★ {repo.stargazers_count}</span>
        <span className="badge">⑂ {repo.forks_count}</span>
        {(repo.topics || []).map((t) => <span className="chip static" key={t}>{t}</span>)}
      </div>
      <p>
        <a href={repo.html_url} target="_blank" rel="noreferrer">GitHub ↗</a>
        {repo.homepage && <> · <a href={repo.homepage} target="_blank" rel="noreferrer">Live demo ↗</a></>}
      </p>
    </article>
  );
}

function Projects() {
  const { data: repos, loading, error } = useFetch(`${API}/users/${USERNAME}/repos?sort=updated&per_page=10`);
  const [language, setLanguage] = useState('All');
  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  const shown = (repos || []).filter((r) => language === 'All' || r.language === language);
  return (
    <div className="stack">
      <div className="chips" role="group" aria-label="Filter by language">
        {FILTERS.map((f) => (
          <button key={f} className={'btn sm' + (f === language ? ' primary' : '')} aria-pressed={f === language} onClick={() => setLanguage(f)}>{f}</button>
        ))}
      </div>
      {shown.length ? <div className="grid-auto">{shown.map((r) => <ProjectCard key={r.id} repo={r} />)}</div>
        : <p className="sub">No {language} repositories among the latest 10.</p>}
    </div>
  );
}

function ProjectDetail({ commitCount }) {
  const { name } = useParams();
  const base = `${API}/repos/${USERNAME}/${encodeURIComponent(name)}`;
  const { data: repo, loading, error } = useFetch(base);
  const commits = useFetch(`${base}/commits?per_page=${commitCount}`);
  if (loading) return <Spinner />;
  if (error) return <div className="stack"><ErrorMessage message={`Could not load "${name}". ${error}`} /><a href="#/projects">← Back to projects</a></div>;
  return (
    <article className="panel stack">
      <a href="#/projects">← Back to projects</a>
      <h2>{repo.full_name}</h2>
      <p className="sub">{repo.description || 'No description yet.'}</p>
      <div className="chips">
        {repo.language && <span className="badge hot">{repo.language}</span>}
        <span className="badge">Stars: {repo.stargazers_count}</span>
        <span className="badge">Forks: {repo.forks_count}</span>
        <span className="badge">Open issues: {repo.open_issues_count}</span>
      </div>
      <a href={repo.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
      <h2>Last {commitCount} commits</h2>
      {commits.loading && <Spinner />}
      {commits.error && <ErrorMessage message={`Commits unavailable: ${commits.error}`} />}
      {commits.data?.map((c) => (
        <div className="commit" key={c.sha}><code>{c.sha.slice(0, 7)}</code><span>{c.commit.message.split('\n')[0]}</span></div>
      ))}
    </article>
  );
}

function About() {
  const { data: user, loading, error } = useFetch(`${API}/users/${USERNAME}`);
  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  return (
    <div className="panel stack" style={{ textAlign: 'center' }}>
      <img className="avatar" src={user.avatar_url} alt={`Avatar of ${user.login}`} />
      <h2>{user.name || user.login}</h2>
      <p className="sub">{user.bio || 'Web programming student at Gachon University.'}</p>
      <div className="chips" style={{ justifyContent: 'center' }}>
        <span className="badge hot">{user.followers} followers</span>
        <span className="badge">{user.public_repos} repos</span>
      </div>
      <a href={user.html_url} target="_blank" rel="noreferrer">GitHub profile ↗</a>
    </div>
  );
}

function PortfolioPages({ commitCount }) {
  const location = useLocation();
  return (
    <div>
      <nav className="subnav" aria-label="Portfolio pages">
        <Link to="/projects" className={location.pathname.startsWith('/projects') ? 'on' : ''}>Projects</Link>
        <Link to="/about" className={location.pathname === '/about' ? 'on' : ''}>About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/projects" replace />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:name" element={<ProjectDetail commitCount={commitCount} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<ErrorMessage message="404: page not found." />} />
      </Routes>
    </div>
  );
}

export default function Portfolio({ commitCount }) {
  return (
    <HashRouter>
      <PortfolioPages commitCount={commitCount} />
    </HashRouter>
  );
}
