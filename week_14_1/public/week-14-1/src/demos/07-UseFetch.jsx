import React, { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { Spinner, ErrorMessage, Out } from '../components/common.jsx';

export default function UseFetchDemo() {
  const [id, setId] = useState(1);
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return (
    <div className="stack">
      <div className="chips">{[1, 2, 3, 999].map((n) => <button className={'btn sm' + (n === id ? ' primary' : '')} key={n} onClick={() => setId(n)}>User {n}</button>)}</div>
      {loading ? <Spinner /> : error ? <ErrorMessage message={error} /> : <Out data={{ name: data.name, email: data.email }} />}
    </div>
  );
}
