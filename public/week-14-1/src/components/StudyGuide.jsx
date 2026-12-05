import React, { useEffect, useState } from 'react';
import ExerciseCard from './ExerciseCard.jsx';
import ProgressBar from './ProgressBar.jsx';
import TaskCard from './TaskCard.jsx';

const STORAGE_KEY = 'week14-study-guide-completed';

function readProgress() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return { completed: [], error: '' };

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError('Saved progress is not a list.');

    const completed = [...new Set(parsed.filter((id) => [1, 2, 3, 4].includes(id)))];
    return { completed, error: '' };
  } catch (error) {
    console.error('Could not read Study Guide progress from localStorage.', error);
    return { completed: [], error: 'Saved progress could not be read. You can continue and save new progress.' };
  }
}

function UseEffectDemo() {
  const code = `// Wrong: the callback returns a Promise, so React gets no cleanup function
useEffect(async () => { await load(); }, []);

// Right: define an async function inside, then call it
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try { await fetch(url, { signal: controller.signal }); }
    catch (e) { if (e.name !== 'AbortError') console.error(e); }
  }
  load();
  return () => controller.abort();
}, []);`;

  return <pre className="code"><code>{code}</code></pre>;
}

function PostOneDemo() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setPost(await response.json());
        setLoading(false);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message);
          setLoading(false);
        }
      }
    }

    loadPost();
    return () => controller.abort();
  }, []);

  if (loading) return <p className="status loading" role="status">Loading post…</p>;
  if (error) return <p className="banner bad" role="alert">Error: {error}</p>;
  return <h3>{post.title}</h3>;
}

const POST_ONE_CODE = `import React, { useState, useEffect } from 'react';

export default function PostOne() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal: controller.signal });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        setPost(await res.json());
        setLoading(false);
      } catch (e) {
        if (e.name !== 'AbortError') { setError(e.message); setLoading(false); }
      }
    }
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="banner bad" role="alert">Error: {error}</p>;
  return <h3>{post.title}</h3>;
}`;

function JsonParseDemo() {
  const [output, setOutput] = useState('Run the comparison.');

  async function compare() {
    const text = '{"id": 1, "title": "Hello"}';
    const parsed = JSON.parse(text);
    const responseJson = new Response(text).json();
    const isPromise = responseJson instanceof Promise;
    const awaited = await responseJson;

    setOutput(`JSON.parse(text) -> ${parsed.title} (immediately, from a string)
res.json() returns a Promise: ${isPromise}
await res.json() -> ${awaited.title} (after reading the body)`);
  }

  return (
    <div className="stack">
      <button className="btn primary" type="button" onClick={compare}>Compare</button>
      <pre className="console" role="status" aria-live="polite">{output}</pre>
    </div>
  );
}

function ContentTypeDemo() {
  const [output, setOutput] = useState('Pick a response (simulated).');

  async function inspectResponse(body, contentType) {
    const response = new Response(body, {
      status: 200,
      headers: { 'content-type': contentType }
    });
    const result = [
      `res.status: ${response.status}`,
      `res.ok: ${response.ok}`,
      `content-type: ${response.headers.get('content-type')}`
    ];

    if (response.headers.get('content-type').includes('application/json')) {
      result.push(`data: ${JSON.stringify(await response.json())}`);
    } else {
      result.push(`Not JSON: check the URL. Body starts: ${(await response.text()).slice(0, 30)}`);
    }

    setOutput(result.join('\n'));
  }

  return (
    <div className="stack">
      <div className="chips" role="group" aria-label="Choose simulated response">
        <button
          className="btn"
          type="button"
          onClick={() => inspectResponse('{"id":1}', 'application/json')}
        >
          200 with JSON
        </button>
        <button
          className="btn"
          type="button"
          onClick={() => inspectResponse('<!doctype html><h1>Home</h1>', 'text/html')}
        >
          200 with HTML
        </button>
      </div>
      <pre className="console" role="status" aria-live="polite">{output}</pre>
    </div>
  );
}

const EXERCISES = [
  {
    id: 1,
    title: "Why can't the useEffect callback be async?",
    answer: 'An async function always returns a Promise. React expects nothing or a cleanup function, so cleanup would not work. Define an async function inside the effect and call it.',
    Demo: UseEffectDemo
  },
  {
    id: 2,
    title: 'Fetch post #1 on mount and show its title or an error',
    answer: 'Fetch inside useEffect, check res.ok, handle loading and error, ignore AbortError, and abort in the cleanup.',
    code: POST_ONE_CODE,
    Demo: PostOneDemo
  },
  {
    id: 3,
    title: 'What is the difference between JSON.parse(text) and response.json()?',
    answer: 'JSON.parse works synchronously on a string you already have. response.json() reads the response body and returns a Promise, so await it.',
    Demo: JsonParseDemo
  },
  {
    id: 4,
    title: 'fetch returns 200 but the data looks wrong. What do you check?',
    answer: "Log res.status and res.headers.get('content-type'). A 200 reply can still be HTML or another unexpected format. Check res.ok before parsing too.",
    Demo: ContentTypeDemo
  }
];

export default function StudyGuide() {
  const [progress, setProgress] = useState(readProgress);
  const [activeExercise, setActiveExercise] = useState(1);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress.completed));
      if (progress.error) setProgress((current) => ({ ...current, error: '' }));
    } catch (error) {
      console.error('Could not save Study Guide progress to localStorage.', error);
      setProgress((current) => ({
        ...current,
        error: 'Progress could not be saved in this browser.'
      }));
    }
  }, [progress.completed]);

  function toggleCompleted(id) {
    setProgress((current) => ({
      ...current,
      completed: current.completed.includes(id)
        ? current.completed.filter((completedId) => completedId !== id)
        : [...current.completed, id]
    }));
  }

  return (
    <div className="study-guide">
      <section className="panel study-guide-intro" aria-labelledby="study-progress-title">
        <div>
          <p className="eyebrow">Four focused exercises</p>
          <h2 id="study-progress-title">A little progress, one request at a time.</h2>
          <p className="sub">Open each answer to review the explanation and try its demo. Your completion marks stay saved on this device.</p>
        </div>
        <ProgressBar completed={progress.completed.length} total={EXERCISES.length} />
        {progress.error && <p className="banner bad" role="alert">{progress.error}</p>}
      </section>

      <nav className="study-task-grid" aria-label="Study Guide exercises">
        {EXERCISES.map((exercise) => (
          <TaskCard
            key={exercise.id}
            exercise={exercise}
            active={activeExercise === exercise.id}
            completed={progress.completed.includes(exercise.id)}
            onSelect={setActiveExercise}
          />
        ))}
      </nav>

      <div className="study-exercise-list">
        {EXERCISES.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            index={index}
            completed={progress.completed.includes(exercise.id)}
            onToggleComplete={toggleCompleted}
          />
        ))}
      </div>
    </div>
  );
}
