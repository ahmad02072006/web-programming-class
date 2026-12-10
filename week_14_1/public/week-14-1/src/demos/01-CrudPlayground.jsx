import React, { useState } from 'react';
import { apiFetch } from '../utils/api.js';
import { Out } from '../components/common.jsx';

const BASE = 'https://jsonplaceholder.typicode.com/posts';
const ACTIONS = {
  GET: [`${BASE}/1`, {}],
  POST: [BASE, { method: 'POST', body: JSON.stringify({ title: 'Hello', body: 'World', userId: 1 }) }],
  PUT: [`${BASE}/1`, { method: 'PUT', body: JSON.stringify({ id: 1, title: 'Replaced', body: 'Full object', userId: 1 }) }],
  PATCH: [`${BASE}/1`, { method: 'PATCH', body: JSON.stringify({ title: 'Only the title changed' }) }],
  DELETE: [`${BASE}/1`, { method: 'DELETE' }],
};

export default function CrudPlayground() {
  const [out, setOut] = useState('Pick a verb.');
  const run = async (verb) => {
    setOut('Loading...');
    try { setOut({ verb, response: await apiFetch(...ACTIONS[verb]) }); }
    catch (e) { setOut(e.message); }
  };
  return (
    <div className="stack">
      <div className="chips">{Object.keys(ACTIONS).map((v) => <button className="btn sm" key={v} onClick={() => run(v)}>{v}</button>)}</div>
      <Out data={out} />
      <p className="hint">JSONPlaceholder is a fake API: changes are not saved.</p>
    </div>
  );
}
