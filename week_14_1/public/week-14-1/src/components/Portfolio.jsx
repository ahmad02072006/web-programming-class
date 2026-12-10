import React, { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { useHashPath, matchPath } from '../lib/router.js';
import { Spinner, ErrorMessage } from './common.jsx';

export const USERNAME = 'ahmad02072006';
const API = 'https://api.github.com';
const FILTERS = ['All', 'JavaScript', 'CSS', 'Python', 'HTML'];

function ProjectCard({ repo }) {
  return (
    <article className="panel repo">
      <h3><a href={`#/projects/${encodeURIComponent(repo.name)}`}>{repo.name}</a></h3>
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

function ProjectDetail({ name, commitCount }) {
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

export default function Portfolio({ commitCount }) {
  const path = useHashPath();
  const detail = matchPath('/projects/:name', path);
  let page;
  if (path === '/projects') page = <Projects />;
  else if (path === '/about') page = <About />;
  else if (detail) page = <ProjectDetail key={detail.name} name={detail.name} commitCount={commitCount} />;
  else page = <ErrorMessage message="404: page not found." />;
  return (
    <div>
      <nav className="subnav" aria-label="Portfolio pages">
        <a href="#/projects" className={path.startsWith('/projects') ? 'on' : ''}>Projects</a>
        <a href="#/about" className={path === '/about' ? 'on' : ''}>About</a>
      </nav>
      {page}
    </div>
  );
}
