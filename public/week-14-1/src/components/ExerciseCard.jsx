import React, { useState } from 'react';

export default function ExerciseCard({ exercise, completed, onToggleComplete, index }) {
  const [answerOpen, setAnswerOpen] = useState(false);
  const Demo = exercise.Demo;

  return (
    <section
      className="panel stack study-exercise-card"
      id={`exercise-${exercise.id}`}
      style={{ '--exercise-index': index }}
      aria-labelledby={`exercise-title-${exercise.id}`}
    >
      <div className="study-exercise-heading">
        <div>
          <div className="eyebrow">Exercise 0{exercise.id}</div>
          <h2 id={`exercise-title-${exercise.id}`}>{exercise.title}</h2>
        </div>
        <label className={`study-completion${completed ? ' is-checked' : ''}`}>
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggleComplete(exercise.id)}
          />
          <span aria-hidden="true" className="study-checkmark">{completed ? '✓' : ''}</span>
          <span>{completed ? 'Done' : 'Mark done'}</span>
        </label>
      </div>

      <button
        className="btn sm study-answer-toggle"
        type="button"
        aria-expanded={answerOpen}
        aria-controls={`exercise-answer-${exercise.id}`}
        onClick={() => setAnswerOpen((open) => !open)}
      >
        {answerOpen ? 'Hide answer' : 'Show answer'}
        <span aria-hidden="true">{answerOpen ? '−' : '+'}</span>
      </button>

      {answerOpen && (
        <div className="study-answer stack" id={`exercise-answer-${exercise.id}`}>
          <p>{exercise.answer}</p>
          {exercise.code && (
            <pre className="code"><code>{exercise.code.trim()}</code></pre>
          )}
          <div className="card study-demo">
            <div className="eyebrow">Try the demo</div>
            <Demo />
          </div>
        </div>
      )}
    </section>
  );
}
