import React, { useState } from 'react';
import { apiFetch } from '../utils/api.js';
import { Out } from '../components/common.jsx';

export default function RateLimit() {
  const [out, setOut] = useState('Check how many GitHub requests you have left.');
  const run = async () => {
    try {
      const { resources: { core } } = await apiFetch('https://api.github.com/rate_limit', { headers: {} });
      setOut({ limit: core.limit, remaining: core.remaining, tryAgainAt: new Date(core.reset * 1000).toLocaleTimeString() });
    } catch (e) { setOut(e.message); }
  };
  return <div className="stack"><button className="btn primary" onClick={run}>Check rate limit</button><Out data={out} /></div>;
}
