import React, { useState } from 'react';
import { Out } from '../components/common.jsx';

export default function ResOk() {
  const [out, setOut] = useState('Request a user that does not exist.');
  const run = async (check) => {
    try {
      const res = await fetch('https://api.github.com/users/this-user-should-not-exist-14-1-xyz');
      if (check && !res.ok) throw new Error(`${res.status}: caught by the res.ok check`);
      setOut({ status: res.status, ok: res.ok, renderedAsData: await res.json() });
    } catch (e) { setOut(e.message); }
  };
  return (
    <div className="stack">
      <div className="chips">
        <button className="btn danger" onClick={() => run(false)}>Without res.ok</button>
        <button className="btn primary" onClick={() => run(true)}>With res.ok</button>
      </div>
      <Out data={out} />
    </div>
  );
}
