import React from 'react';

export default function TaskCard({ exercise, active, completed, onSelect }) {
  return (
    <a
      className={`study-task-card${active ? ' is-active' : ''}${completed ? ' is-complete' : ''}`}
      href={`#exercise-${exercise.id}`}
      aria-current={active ? 'location' : undefined}
      onClick={() => onSelect(exercise.id)}
    >
      <span className="study-task-number">0{exercise.id}</span>
      <span className="study-task-title">{exercise.title}</span>
      <span className="study-task-status">
        {completed ? 'Complete ✓' : active ? 'Current exercise' : 'Open exercise'}
      </span>
    </a>
  );
}
