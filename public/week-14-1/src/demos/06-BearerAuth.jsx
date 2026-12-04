import React, { useState } from 'react';
import { setToken, authHeaders } from '../utils/api.js';
import { Out } from '../components/common.jsx';

// Simulated server: no real token is ever typed or sent.
const fakeServer = (headers) => headers.Authorization === 'Bearer demo-token'
  ? { status: 200, user: 'demo student' } : { status: 401, error: 'Unauthorized' };

export default function BearerAuth() {
  const [out, setOut] = useState('Call the protected endpoint.');
  const call = () => setOut({ sentHeaders: authHeaders(), response: fakeServer(authHeaders()) });
  return (
    <div className="stack">
      <div className="chips">
        <button className="btn" onClick={() => { setToken('demo-token'); call(); }}>Log in + call</button>
        <button className="btn" onClick={() => { setToken(null); call(); }}>Log out + call</button>
      </div>
      <Out data={out} />
      <p className="hint">Never put a secret key in front-end code: it ends up in the public bundle.</p>
    </div>
  );
}
