import React, { useState } from 'react';

export default function Feedback(): JSX.Element {
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  return (
    <div className="vd-feedback">
      <span>Was this page helpful?</span>
      <button type="button" className="vd-btn" aria-pressed={answer === 'yes'} onClick={() => setAnswer('yes')}>
        Yes
      </button>
      <button type="button" className="vd-btn" aria-pressed={answer === 'no'} onClick={() => setAnswer('no')}>
        Not really
      </button>
      <span role="status" style={{ fontWeight: 400, fontSize: 14 }}>
        {answer === 'yes' && 'Glad it helped.'}
        {answer === 'no' && (
          <>
            Thanks. <a href="https://github.com/VoidenHQ/feedback/issues">Tell us what was missing.</a>
          </>
        )}
      </span>
    </div>
  );
}
