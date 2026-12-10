import React, { useState } from 'react';
import { Out } from '../components/common.jsx';

export default function ApiFetch() {
  const [out, setOut] = useState('A 204 reply has an empty body (simulated here).');
  const naive = async () => {
    try { await new Response(null, { status: 204 }).json(); }
    catch (e) { setOut(`${e.name}: ${e.message}`); }
  };
  const safe = async () => {
    const res = new Response(null, { status: 204 });
    setOut(`apiFetch logic returns: ${res.status === 204 ? 'null' : await res.json()}`);
  };
  return (
    <div className="stack">
      <div className="chips">
        <button className="btn danger" onClick={naive}>res.json() directly</button>
        <button className="btn primary" onClick={safe}>Check 204 first</button>
      </div>
      <Out data={out} />
    </div>
  );
}
