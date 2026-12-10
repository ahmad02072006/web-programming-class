import React, { useState } from 'react';
import { Code } from './common.jsx';
import D01 from '../demos/01-CrudPlayground.jsx';
import S01 from 'raw:../demos/01-CrudPlayground.jsx';
import D02 from '../demos/02-ProjectList.jsx';
import S02 from 'raw:../demos/02-ProjectList.jsx';
import D03 from '../demos/03-ResOk.jsx';
import S03 from 'raw:../demos/03-ResOk.jsx';
import D04 from '../demos/04-ApiFetch.jsx';
import S04 from 'raw:../demos/04-ApiFetch.jsx';
import D05 from '../demos/05-RateLimit.jsx';
import S05 from 'raw:../demos/05-RateLimit.jsx';
import D06 from '../demos/06-BearerAuth.jsx';
import S06 from 'raw:../demos/06-BearerAuth.jsx';
import D07 from '../demos/07-UseFetch.jsx';
import S07 from 'raw:../demos/07-UseFetch.jsx';
import D08 from '../demos/08-RepoPage.jsx';
import S08 from 'raw:../demos/08-RepoPage.jsx';
import D09 from '../demos/09-LoadMore.jsx';
import S09 from 'raw:../demos/09-LoadMore.jsx';
import D10 from '../demos/10-CorsDemo.jsx';
import S10 from 'raw:../demos/10-CorsDemo.jsx';
import S11 from 'raw:./Portfolio.jsx';
import S12 from 'raw:../hooks/useFetch.js';

const DEMOS = [
  ['01', 'Full CRUD with fetch', 6, D01, S01],
  ['02', 'Three-state fetch pattern', 13, D02, S02],
  ['03', 'Why res.ok matters', 14, D03, S03],
  ['04', 'apiFetch wrapper (204)', 17, D04, S04],
  ['05', 'Rate limits', 20, D05, S05],
  ['06', 'Bearer token auth', 22, D06, S06],
  ['07', 'Custom useFetch hook', 26, D07, S07],
  ['08', 'URL params + useFetch', 30, D08, S08],
  ['09', 'Load more', 35, D09, S09],
  ['10', 'CORS from the browser', 32, D10, S10],
  ['11', 'Challenge solution: portfolio', 31, () => <a className="btn primary" href="task2-code-challenge.html">Open Task 2</a>, S11],
  ['12', 'Homework starter: useFetch', 39, () => <a className="btn primary" href="task1-github-portfolio.html">Open Task 1</a>, S12],
];

export default function Lab() {
  const [active, setActive] = useState('01');
  const [showCode, setShowCode] = useState(false);
  const [n, title, slide, Demo, source] = DEMOS.find((d) => d[0] === active);
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Demos">
        {DEMOS.map(([id]) => <button key={id} role="tab" aria-selected={id === active} className={id === active ? 'on' : ''} onClick={() => { setActive(id); setShowCode(false); }}>{id}</button>)}
      </div>
      <div className="panel stack" key={active}>
        <div className="eyebrow">Demo {n} · slide {slide}</div>
        <h2>{title}</h2>
        <button className="btn sm" aria-pressed={showCode} onClick={() => setShowCode((s) => !s)}>{showCode ? 'Hide source' : 'View source'}</button>
        <div className="card"><Demo /></div>
        {showCode && <Code code={source} />}
      </div>
    </div>
  );
}
