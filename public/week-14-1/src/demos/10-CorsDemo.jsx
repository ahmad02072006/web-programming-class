import React, { useState } from 'react';
import { Out } from '../components/common.jsx';

export default function CorsDemo() {
  const [out, setOut] = useState('Compare an API that allows your origin with a site that does not.');
  const run = async (url) => {
    setOut('Loading...');
    try { const r = await fetch(url); setOut(`${url}\nAllowed: status ${r.status}`); }
    catch (e) { setOut(`${url}\nBlocked or unreachable: ${e.name}: ${e.message}`); }
  };
  return (
    <div className="stack">
      <div className="chips">
        <button className="btn" onClick={() => run('https://api.github.com/zen')}>GitHub API</button>
        <button className="btn" onClick={() => run('https://example.com/')}>example.com</button>
      </div>
      <Out data={out} />
    </div>
  );
}
