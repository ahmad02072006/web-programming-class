import React, { useEffect, useMemo, useState } from 'react';

/* ---------- shared helpers ---------- */
const useLocal = (key, initial) => {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ } }, [key, v]);
  return [v, setV];
};

const download = (name, data) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
};

const Code = ({ children, label }) => (
  <figure className="code">
    {label && <figcaption>{label}</figcaption>}
    <pre><code>{children}</code></pre>
  </figure>
);

const Section = ({ id, num, title, kicker, children }) => (
  <section id={id} className="section">
    <header className="section-head">
      <span className="snum">{num}</span>
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
    </header>
    {children}
  </section>
);

/* ---------- header + hero ---------- */
function Nav() {
  const links = [['tasks', 'Tasks'], ['lab', 'Server lab'], ['grades', 'Challenge'], ['exercises', 'Exercises'], ['personal', 'Personal page']];
  return (
    <header className="nav">
      <a className="brand" href="../index.html"><span className="dot" />Ochilov Akhmadjon</a>
      <nav>
        {links.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        <a className="back" href="../index.html">← All weeks</a>
      </nav>
    </header>
  );
}

const BOOT = ['$ node --version', 'v22.23.5', '$ npm run grades', '✔ 5 students graded → grades.json', '$ node lab/server.js', 'Server running at http://localhost:3000'];

function Terminal() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= BOOT.length) return undefined;
    const t = setTimeout(() => setN(n + 1), n % 2 === 0 ? 700 : 350);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="terminal" aria-label="Terminal animation">
      <div className="bar"><i /><i /><i /><span>week14_2 — bash</span></div>
      <pre>{BOOT.slice(0, n).map((l, i) => <div key={i} className={l.startsWith('$') ? 'cmd' : 'out'}>{l}</div>)}<span className="caret" /></pre>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div>
        <p className="kicker">Week 14 · Friday · Part 2</p>
        <h1>JavaScript, <em>without</em> the browser.</h1>
        <p className="lead">Introduction to Node.js — a tiny HTTP server, a grade calculator, four file-system exercises, and an update to my personal page. Everything below is interactive React; the real Node scripts are included in this folder.</p>
        <div className="cta"><a className="btn" href="#tasks">See the four tasks</a><a className="btn ghost" href="#grades">Jump to calculator</a></div>
      </div>
      <Terminal />
    </section>
  );
}

/* ---------- tasks overview ---------- */
const TASKS = [
  { id: 't1', title: 'Node.js Server', href: '#lab', pct: 25, desc: 'http module: GET /, GET /time, 404 for the rest, PORT from .env, bonus /data.' },
  { id: 't2', title: 'Practice Challenge · page 13', href: '#grades', pct: 25, desc: 'Read student scores, compute averages + letter grades, validate, export grades.json.' },
  { id: 't3', title: 'Practice Exercises 1–4', href: '#exercises', pct: 25, desc: 'File reading, CommonJS modules, listing files, and .gitignore for node_modules.' },
  { id: 't4', title: 'Personal page update', href: '#personal', pct: 25, desc: 'Add Node.js elements to my personal page.' },
];

function Tasks() {
  const [done, setDone] = useLocal('w14_2_done', {});
  const total = TASKS.filter(t => done[t.id]).reduce((s, t) => s + t.pct, 0);
  return (
    <Section id="tasks" num="00" kicker="Overview" title="Four tasks, 25% each">
      <div className="cards">
        {TASKS.map((t, i) => (
          <article key={t.id} className={'card' + (done[t.id] ? ' done' : '')}>
            <span className="big">{i + 1}</span>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <div className="row">
              <a href={t.href}>Open ↓</a>
              <label className="check"><input type="checkbox" checked={!!done[t.id]} onChange={e => setDone({ ...done, [t.id]: e.target.checked })} />done</label>
            </div>
          </article>
        ))}
      </div>
      <div className="meter" role="progressbar" aria-valuenow={total} aria-valuemin="0" aria-valuemax="100">
        <div style={{ width: total + '%' }} /><span>{total}% of Week 14_2 checked off</span>
      </div>
    </Section>
  );
}

/* ---------- task 1: server lab ---------- */
const DATA = { course: 'Web Programming K0126_002', week: 14, topic: 'Node.js', tools: ['http', 'fs', 'path', 'dotenv'] };

function Lab() {
  const [port, setPort] = useLocal('w14_2_port', '3000');
  const [path, setPath] = useState('/');
  const [log, setLog] = useState([]);
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  const route = p => {
    if (p === '/') return { status: 200, type: 'text/plain', body: 'Welcome to Node.js!' };
    if (p === '/time') return { status: 200, type: 'application/json', body: JSON.stringify({ time: new Date().toISOString() }, null, 2) };
    if (p === '/data') return { status: 200, type: 'application/json', body: JSON.stringify(DATA, null, 2) };
    return { status: 404, type: 'text/plain', body: 'Not Found' };
  };
  const send = p => { const r = route(p); setPath(p); setLog(l => [{ p, status: r.status, at: new Date().toLocaleTimeString() }, ...l].slice(0, 6)); };
  const res = route(path);

  return (
    <Section id="lab" num="01" kicker="Task 1 · Node.js Server" title="A tiny HTTP server">
      <p className="note">GitHub Pages cannot run a Node process, so this is a faithful browser simulation. The real server is in <code>lab/server.js</code> — run it with <code>npm start</code>.</p>
      <div className="split">
        <div className="panel">
          <label className="field">PORT (from .env)
            <input value={port} onChange={e => setPort(e.target.value.replace(/\D/g, '').slice(0, 5))} inputMode="numeric" />
          </label>
          <p className="mono small">Server running at http://localhost:{port || '3000'}</p>
          <div className="chips">
            {['/', '/time', '/data', '/nope'].map(p => <button key={p} className={'chip' + (p === path ? ' on' : '')} onClick={() => send(p)}>GET {p}</button>)}
          </div>
          <div className="response">
            <div className={'status s' + res.status}>{res.status} {res.status === 200 ? 'OK' : 'Not Found'}</div>
            <div className="mono small dim">Content-Type: {res.type}</div>
            <pre>{res.body}</pre>
          </div>
          <p className="small dim">Live clock (what /time would return): <b className="mono">{now.toISOString()}</b></p>
          <ul className="log">{log.map((l, i) => <li key={i}><span className={'pill s' + l.status}>{l.status}</span> GET {l.p} <em>{l.at}</em></li>)}</ul>
        </div>
        <Code label="lab/server.js">{`require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Node.js!');
  } else if (req.url === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ time: new Date().toISOString() }));
  } else if (req.url === '/data') {
    fs.promises.readFile(path.join(__dirname, 'data.json'), 'utf8')
      .then(d => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(d); })
      .catch(() => { res.writeHead(500); res.end('Read failed'); });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(PORT, () => console.log('Server running at http://localhost:' + PORT));`}</Code>
      </div>
    </Section>
  );
}

/* ---------- task 2: grade calculator ---------- */
const SAMPLE = [
  { name: 'Aziza', scores: [92, 88, 95] },
  { name: 'Bobur', scores: [78, 82, 75] },
  { name: 'Dilnoza', scores: [65, 70, 58] },
  { name: 'Jasur', scores: [45, 52, 60] },
  { name: 'Malika', scores: [100, 97, 99] },
];
const letter = a => (a >= 90 ? 'A' : a >= 80 ? 'B' : a >= 70 ? 'C' : a >= 60 ? 'D' : 'F');
const valid = v => v !== '' && !Number.isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 100;

function Grades() {
  const [rows, setRows] = useLocal('w14_2_students', SAMPLE);
  const setName = (i, name) => setRows(rows.map((r, k) => (k === i ? { ...r, name } : r)));
  const setScore = (i, j, v) => setRows(rows.map((r, k) => (k === i ? { ...r, scores: r.scores.map((s, m) => (m === j ? v : s)) } : r)));

  const result = useMemo(() => rows.map(r => {
    const ok = r.name.trim() !== '' && r.scores.every(valid);
    const avg = ok ? r.scores.reduce((a, b) => a + Number(b), 0) / r.scores.length : null;
    return { ...r, ok, avg, grade: ok ? letter(avg) : '—' };
  }), [rows]);

  const good = result.filter(r => r.ok);
  const classAvg = good.length ? good.reduce((s, r) => s + r.avg, 0) / good.length : 0;
  const passing = good.filter(r => r.avg >= 60).length;
  const dist = ['A', 'B', 'C', 'D', 'F'].map(g => ({ g, n: good.filter(r => r.grade === g).length }));
  const max = Math.max(1, ...dist.map(d => d.n));
  const invalid = result.length - good.length;

  const exportGrades = () => download('grades.json', {
    generatedAt: new Date().toISOString(),
    classAverage: Number(classAvg.toFixed(2)),
    students: good.map(r => ({ name: r.name.trim(), scores: r.scores.map(Number), average: Number(r.avg.toFixed(2)), grade: r.grade })),
  });

  return (
    <Section id="grades" num="02" kicker="Task 2 · Practice Challenge, page 13" title="Grade calculator">
      <div className="split wide-left">
        <div className="panel">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Student</th><th>Test 1</th><th>Test 2</th><th>Test 3</th><th>Avg</th><th>Grade</th><th /></tr></thead>
              <tbody>
                {result.map((r, i) => (
                  <tr key={i}>
                    <td><input aria-label="name" className={r.name.trim() ? '' : 'bad'} value={r.name} onChange={e => setName(i, e.target.value)} /></td>
                    {r.scores.map((s, j) => <td key={j}><input aria-label={`score ${j + 1}`} className={'num' + (valid(s) ? '' : ' bad')} value={s} onChange={e => setScore(i, j, e.target.value)} /></td>)}
                    <td className="mono">{r.ok ? r.avg.toFixed(1) : '—'}</td>
                    <td><span className={'grade g' + r.grade}>{r.grade}</span></td>
                    <td><button className="x" aria-label="remove" onClick={() => setRows(rows.filter((_, k) => k !== i))}>×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {invalid > 0 && <p className="warn">⚠ {invalid} row{invalid > 1 ? 's' : ''} invalid — names are required and scores must be numbers from 0 to 100. They are left out of the export.</p>}
          <div className="cta">
            <button className="btn small" onClick={() => setRows([...rows, { name: '', scores: ['', '', ''] }])}>+ Add student</button>
            <button className="btn small ghost" onClick={() => download('students.json', rows.map(r => ({ name: r.name, scores: r.scores.map(Number) })))}>Download students.json</button>
            <button className="btn small" onClick={exportGrades} disabled={!good.length}>Export grades.json</button>
            <button className="btn small ghost" onClick={() => setRows(SAMPLE)}>Reset</button>
          </div>
        </div>
        <div className="panel">
          <div className="stats">
            <div><b>{good.length}</b><span>valid students</span></div>
            <div><b>{classAvg.toFixed(1)}</b><span>class average</span></div>
            <div><b>{passing}</b><span>passing (≥ 60)</span></div>
          </div>
          <h4>Grade distribution</h4>
          <div className="bars">
            {dist.map(d => (
              <div key={d.g} className="bar"><span>{d.g}</span><div><i className={'g' + d.g} style={{ width: (d.n / max) * 100 + '%' }} /></div><b>{d.n}</b></div>
            ))}
          </div>
          <p className="small dim">Scale: A 90–100 · B 80–89 · C 70–79 · D 60–69 · F &lt; 60. A boundary score gets the higher grade.</p>
          <p className="small">CLI version: <code>npm run grades</code></p>
        </div>
      </div>
    </Section>
  );
}

/* ---------- task 3: exercises 1-4 ---------- */
function Ex1() {
  const [run, setRun] = useState(0);
  const [lines, setLines] = useState([]);
  const start = () => {
    setLines([]);
    const id = run + 1; setRun(id);
    const push = t => setLines(l => [...l, t]);
    push('start');
    setTimeout(() => push('readFileSync → blocks, returns {"name":"notes"}'), 150);
    setTimeout(() => push('readFile (async) → callback fires later'), 700);
    push('end of script (sync code finished first)');
  };
  return (
    <div>
      <p>Read a JSON file two ways: <code>readFileSync</code> blocks everything; <code>fs.promises.readFile</code> lets other code run meanwhile.</p>
      <button className="btn small" onClick={start}>▶ Run exercise 1</button>
      <ol className="trace">{lines.map((l, i) => <li key={i}>{l}</li>)}</ol>
      <Code label="exercises/e1-read-file.js">{`const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'data.json');

console.log('start');
console.log('sync :', JSON.parse(fs.readFileSync(file, 'utf8')));

fs.promises.readFile(file, 'utf8')
  .then(t => console.log('async:', JSON.parse(t)))
  .catch(err => console.error('Read failed:', err.message));

console.log('end of script');`}</Code>
    </div>
  );
}

function Ex2() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  return (
    <div>
      <p>Export from <code>math.js</code>, import with destructuring in <code>main.js</code>.</p>
      <div className="inline">
        <label className="field">a<input className="num" type="number" value={a} onChange={e => setA(Number(e.target.value))} /></label>
        <label className="field">b<input className="num" type="number" value={b} onChange={e => setB(Number(e.target.value))} /></label>
      </div>
      <div className="flow">
        <div>math.js<br /><code>module.exports = {'{ add, multiply }'}</code></div>
        <span>→</span>
        <div>main.js<br /><code>const {'{ add, multiply }'} = require('./math')</code></div>
      </div>
      <p className="mono">add({a}, {b}) = <b>{a + b}</b> &nbsp; multiply({a}, {b}) = <b>{a * b}</b></p>
      <Code label="exercises/e2-modules/math.js">{`function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }
module.exports = { add, multiply };`}</Code>
    </div>
  );
}

const TREE = [
  { name: 'challenge', dir: true }, { name: 'exercises', dir: true }, { name: 'lab', dir: true }, { name: 'node_modules', dir: true },
  { name: 'package.json', size: 512 }, { name: '.gitignore', size: 34 }, { name: '.env', size: 12 }, { name: 'index.html', size: 1830 },
];

function Ex3() {
  const [show, setShow] = useState(true);
  const files = TREE.filter(f => show || !f.dir);
  const total = TREE.filter(f => !f.dir).reduce((s, f) => s + f.size, 0);
  return (
    <div>
      <p>List a directory with <code>fs.promises.readdir</code> and measure files with <code>stat</code>.</p>
      <label className="check"><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> include folders</label>
      <ul className="tree">{files.map(f => <li key={f.name}><span>{f.dir ? '📁' : '📄'} {f.name}</span><em>{f.dir ? 'dir' : f.size + ' B'}</em></li>)}</ul>
      <p className="mono small">{files.length} entries · files total {total} bytes</p>
      <Code label="exercises/e3-list-files.js">{`const { promises: fsp } = require('fs');
const path = require('path');

async function main(dir = '.') {
  const names = await fsp.readdir(dir);
  for (const name of names) {
    const st = await fsp.stat(path.join(dir, name));
    console.log((st.isDirectory() ? 'DIR ' : 'FILE') + ' ' + name + ' ' + st.size);
  }
}
main(process.argv[2]);`}</Code>
    </div>
  );
}

function Ex4() {
  const [txt, setTxt] = useState('node_modules/\n.env\n');
  const ignored = txt.split('\n').map(s => s.trim()).some(l => /^\/?node_modules\/?$/.test(l));
  const envIgnored = txt.split('\n').map(s => s.trim()).some(l => /^\/?\.env$/.test(l));
  return (
    <div>
      <p>Edit the <code>.gitignore</code> below. <code>node_modules/</code> must never be committed.</p>
      <textarea className="area" value={txt} onChange={e => setTxt(e.target.value)} rows={5} spellCheck="false" />
      <ul className="checks">
        <li className={ignored ? 'ok' : 'no'}>{ignored ? '✔' : '✘'} node_modules/ is ignored</li>
        <li className={envIgnored ? 'ok' : 'no'}>{envIgnored ? '✔' : '✘'} .env is ignored (secrets stay private)</li>
      </ul>
      <Code label="exercises/e4-gitignore.js">{`const fs = require('fs');
const lines = fs.readFileSync('.gitignore', 'utf8').split('\\n').map(s => s.trim());
const ok = lines.some(l => /^\\/?node_modules\\/?$/.test(l));
console.log(ok ? '✔ node_modules/ is ignored' : '✘ add node_modules/ to .gitignore');
process.exit(ok ? 0 : 1);`}</Code>
    </div>
  );
}

function Exercises() {
  const tabs = [['1', 'File read', Ex1], ['2', 'Modules', Ex2], ['3', 'List files', Ex3], ['4', 'Gitignore', Ex4]];
  const [tab, setTab] = useState('1');
  const Cur = tabs.find(t => t[0] === tab)[2];
  return (
    <Section id="exercises" num="03" kicker="Task 3 · Practice Exercises 1–4" title="Four small Node exercises">
      <div className="tabs" role="tablist">
        {tabs.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><b>{k}</b>{t}</button>)}
      </div>
      <div className="panel"><Cur /></div>
    </Section>
  );
}

/* ---------- task 4: personal page ---------- */
function Personal() {
  const items = [
    ['Server-side JavaScript', 'Node.js runs JavaScript outside the browser on V8 + libuv, with access to the file system and the http module.'],
    ['Non-blocking I/O', 'The event loop lets one thread serve many requests: sync code, then nextTick, promises, then timers.'],
    ['Tooling', 'npm, package.json scripts, semantic versions (^ and ~), nodemon, and dotenv for secrets.'],
  ];
  const [copied, setCopied] = useState(false);
  const snippet = `<section id="nodejs">\n  <h2>Node.js</h2>\n  <p>Built an HTTP server, a grade calculator and file-system exercises.</p>\n  <a href="week14_2/index.html">Open Week 14_2 →</a>\n</section>`;
  return (
    <Section id="personal" num="04" kicker="Task 4 · Update your personal page" title="Node.js on my personal page">
      <div className="cards three">
        {items.map(([t, d]) => <article key={t} className="card"><h3>{t}</h3><p>{d}</p></article>)}
      </div>
      <div className="panel">
        <p>Snippet added to my personal page:</p>
        <Code>{snippet}</Code>
        <button className="btn small" onClick={() => { navigator.clipboard?.writeText(snippet); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? 'Copied ✔' : 'Copy snippet'}</button>
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tasks />
        <Lab />
        <Grades />
        <Exercises />
        <Personal />
      </main>
      <footer><a href="../index.html">← Back to all weeks</a><span>Week 14_2 · Ochilov Akhmadjon · Web Programming K0126_002</span></footer>
    </>
  );
}
