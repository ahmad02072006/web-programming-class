// Builds React task bundles and generated pages while preserving the standalone Study Guide.
// Usage:  npm install  &&  npm run build
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const rawPlugin = {   // lets us `import src from 'raw:./file.jsx'` to show source code on the page
  name: 'raw',
  setup(b) {
    b.onResolve({ filter: /^raw:/ }, (a) => ({ path: resolve(a.resolveDir, a.path.slice(4)), namespace: 'raw' }));
    b.onLoad({ filter: /.*/, namespace: 'raw' }, (a) => ({ contents: 'export default ' + JSON.stringify(readFileSync(a.path, 'utf8')), loader: 'js' }));
  },
};

const TASKS = [
  { n: 1, file: 'task1-github-portfolio', nav: 'Portfolio', icon: '01', title: 'GitHub-Powered Portfolio', eyebrow: 'Task 01 · Homework (slide 39)',
    desc: 'My GitHub repositories with a language filter, a /projects/:name detail page with the last 3 commits, and an About page from my profile.',
    badges: ['useFetch', 'language filter', 'detail route', 'profile'], hot: 'slide 39' },
  { n: 2, file: 'task2-code-challenge', nav: 'Challenge', icon: '02', title: 'Code Challenge: GitHub API Portfolio', eyebrow: 'Task 02 · Code challenge (slide 31)',
    desc: 'Live repository cards with stars, forks, topics and links. Each project opens a detail page with its stats and last 5 commits.',
    badges: ['GitHub API', 'ProjectCard', 'last 5 commits'], hot: 'slide 31' },
  { n: 3, file: 'task3-live-lab', nav: 'Live Lab', icon: '03', title: 'API Integration Lab', eyebrow: 'Task 03 · Demos & source 01-12',
    desc: 'The lecture topics as interactive demos: CRUD, three states, res.ok, 204, rate limits, auth, useFetch, load more and CORS.',
    badges: ['12 items', 'view source'], hot: 'demos 01-12' },
  { n: 4, file: 'task4-sprint-quiz', nav: 'Test', icon: '04', title: 'API Integration Sprint Test & Mastery', eyebrow: 'Task 04 · Test',
    desc: 'A timed 12-question practice sprint, a mastery mode, and the 8 lecture slide quizzes with the reasoning for every option.',
    badges: ['12 practice questions', '8 slide quizzes', 'timer'], hot: 'sprint + mastery' },
  { n: 5, file: 'task5-study-guide', nav: 'Study Guide', icon: '05', title: 'Study Guide · Exercises 1-4', eyebrow: 'Task 05 · Study guide',
    desc: 'Work through Study Guide Exercises 1-4 with explanations, interactive demos, and saved progress.',
    badges: ['Exercises 1-4', 'saved progress'], hot: 'study guide' },
  { n: 6, file: 'task6-repo-explorer', nav: 'Repo Explorer', icon: '06', title: 'GitHub Repository Explorer', eyebrow: 'Task 06 · Video lecture practice challenge',
    desc: 'Search a GitHub username and explore their 10 most recently updated repositories.',
    badges: ['useFetch', 'AbortController', 'res.ok', 'language filter'], hot: 'video lecture challenge', standalone: true },
];

const nav = (active) => `
  <nav class="nav" aria-label="Week 14_1 tasks">
    <a class="brand" href="index.html">NEXUS<i>/API</i> · 14_1</a>
    <a class="tab" href="../index.html">← Back to course</a>
    ${TASKS.map((t) => `<a class="tab${t.n === active ? ' on' : ''}" href="${t.file}.html">${t.icon} ${t.nav}</a>`).join('\n    ')}
    <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light mode" title="Switch to light mode"><span aria-hidden="true">☼</span></button>
  </nav>`;

const head = (title) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Web Programming Week 14_1</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/theme.css">
<script src="assets/theme-toggle.js" defer></script>
</head>`;

for (const t of TASKS.filter((task) => !task.standalone)) {
  writeFileSync(`${t.file}.html`, `${head(t.title)}
<body>
<div class="shell">${nav(t.n)}
  <header class="hero">
    <div class="eyebrow">${t.eyebrow}</div>
    <h1>${t.title}</h1>
    <p>${t.desc}</p>
    <div class="meta">${t.badges.map((b, i) => `<span class="badge${i === 0 ? ' hot' : ''}">${b}</span>`).join('')}</div>
  </header>
  <main id="root"><noscript><div class="banner bad">This page needs JavaScript.</div></noscript></main>
  <footer class="foot">Web Programming K0126_002 · Week 14_1 · API Integration with React</footer>
</div>
<script src="dist/task${t.n}.js"></script>
</body>
</html>
`);
}

writeFileSync('index.html', `${head('Week 14_1 — API Integration')}
<body>
<div class="shell">
  <nav class="nav" aria-label="Week 14_1 tasks"><a class="brand" href="index.html">NEXUS<i>/API</i> · 14_1</a>
    <a class="tab" href="../index.html">← Back to course</a>
    ${TASKS.map((t) => `<a class="tab" href="${t.file}.html">${t.icon} ${t.nav}</a>`).join('\n    ')}
    <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light mode" title="Switch to light mode"><span aria-hidden="true">☼</span></button>
  </nav>
  <header class="hero">
    <div class="eyebrow">Web Programming K0126_002 · Week 14 · Monday</div>
    <h1>API Integration<br>with React</h1>
    <p>Connecting React to the real world: REST, loading and error states, a reusable useFetch hook and the GitHub API.</p>
    <div class="meta"><span class="badge hot">${TASKS.length} tasks</span><span class="badge">fetch</span><span class="badge">useFetch</span><span class="badge">GitHub API</span></div>
  </header>
  <main class="hub">
    ${TASKS.map((t) => `<a class="panel task" href="${t.file}.html">
      <div class="num">${t.icon}</div><h3>${t.title}</h3><p>${t.desc}</p>
      <span class="go">OPEN MISSION → <span style="color:var(--dim)">${t.hot}</span></span></a>`).join('\n    ')}
  </main>
  <section class="stack" style="margin-top:22px"><h2>Lecture links (slide 39)</h2>
    <div class="chips">${[['Study Guide','StudyGuide.html'],['Video Lecture','VideoLecture.html'],['Sprint Quiz','SprintQuiz.html'],['Lecture Notes','APIIntegration_v2.pdf'],['Demos','APIIntegration_demos.html']].map(([l,f]) => `<a class="btn" href="https://muxiddin19.github.io/WebPro/week13/WebPro_Week14_Mon_${f}" target="_blank" rel="noreferrer">${l} ↗</a>`).join('')}</div>
  </section>
  <footer class="foot">Built with React · live data needs an internet connection</footer>
</div>
</body>
</html>
`);

await build({
  entryPoints: Object.fromEntries(TASKS.filter((task) => !task.standalone).map((t) => [`task${t.n}`, `src/entries/task${t.n}.jsx`])),
  outdir: 'dist', bundle: true, minify: true, format: 'iife', target: 'es2020',
  loader: { '.jsx': 'jsx' }, plugins: [rawPlugin],
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [],
  logLevel: 'info',
});
console.log('✓ built');
