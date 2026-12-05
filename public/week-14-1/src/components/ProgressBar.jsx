import React from 'react';

export default function ProgressBar({ completed, total }) {
  const percentage = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="study-progress">
      <div className="study-progress-copy">
        <span className="eyebrow">Your progress</span>
        <strong aria-live="polite">{completed} / {total} exercises complete</strong>
      </div>
      <div
        className="study-progress-track"
        role="progressbar"
        aria-label="Study Guide completion"
        aria-valuemin="0"
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-valuetext={`${completed} of ${total} exercises complete`}
      >
        <span className="study-progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
