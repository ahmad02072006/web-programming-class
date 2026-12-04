import { useState, useEffect } from 'react';

// Reusable data-fetching hook (slide 26): data, loading, error + AbortController cleanup.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setData(null); setLoading(true); setError(null);   // reset before each fetch

    fetch(url, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) {
          if ((r.status === 403 || r.status === 429) && r.headers.get('x-ratelimit-remaining') === '0') {
            const at = new Date(Number(r.headers.get('x-ratelimit-reset')) * 1000);
            throw new Error(`GitHub rate limit reached. Try again at ${at.toLocaleTimeString()}.`);
          }
          throw new Error(`HTTP ${r.status}`);          // fetch does not throw on 4xx/5xx
        }
        return r.json();
      })
      .then((d) => { setData(d); setLoading(false); })
      .catch((e) => {
        if (e.name !== 'AbortError') { setError(e.message); setLoading(false); }
      });

    return () => ctrl.abort();
  }, [url]);

  return { data, loading, error };
}
