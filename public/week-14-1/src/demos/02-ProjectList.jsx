import React, { useState, useEffect } from 'react';
import { Spinner, ErrorMessage } from '../components/common.jsx';

export default function ProjectList() {
  const [input, setInput] = useState('ahmad02072006');
  const [username, setUsername] = useState(input);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(null);
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=5`, { signal: controller.signal })
      .then((res) => { if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`); return res.json(); })
      .then((data) => { setRepos(data); setLoading(false); })
      .catch((err) => { if (err.name !== 'AbortError') { setError(err.message); setLoading(false); } });
    return () => controller.abort();
  }, [username]);

  return (
    <div className="stack">
      <form className="row" onSubmit={(e) => { e.preventDefault(); if (input.trim()) setUsername(input.trim()); }}>
        <input type="text" aria-label="GitHub username" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn primary" style={{ flex: 'none' }}>Load</button>
      </form>
      {loading ? <Spinner /> : error ? <ErrorMessage message={error} /> : <ul>{repos.map((r) => <li key={r.id}>{r.name}</li>)}</ul>}
    </div>
  );
}
