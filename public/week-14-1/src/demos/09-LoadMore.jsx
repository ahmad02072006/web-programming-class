import React, { useState, useEffect } from 'react';
import { Spinner, ErrorMessage } from '../components/common.jsx';

export default function LoadMore() {
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;                       // stops Strict Mode appending a page twice
    setLoading(true); setError(null);
    fetch(`https://api.github.com/users/facebook/repos?sort=updated&per_page=6&page=${page}`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((data) => {
        if (ignore) return;
        setRepos((prev) => [...prev, ...data]);   // APPEND, do not replace
        setHasMore(data.length === 6); setLoading(false);
      })
      .catch((e) => { if (!ignore) { setError(e.message); setLoading(false); } });
    return () => { ignore = true; };
  }, [page, retry]);

  return (
    <div className="stack">
      <ul>{repos.map((r) => <li key={r.id}>{r.name}</li>)}</ul>
      {loading && <Spinner />}
      {error && <><ErrorMessage message={error} /><button className="btn" onClick={() => setRetry((n) => n + 1)}>Retry</button></>}
      {!error && hasMore && <button className="btn primary" disabled={loading} onClick={() => setPage((p) => p + 1)}>{loading ? 'Loading...' : 'Load More'}</button>}
    </div>
  );
}
