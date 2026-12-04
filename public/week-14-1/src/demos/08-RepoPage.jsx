import React, { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { matchPath } from 'react-router-dom';
import { Spinner, ErrorMessage, Out } from '../components/common.jsx';

function Repo({ owner, name }) {
  const base = `https://api.github.com/repos/${owner}/${name}`;
  const repo = useFetch(base);
  const commits = useFetch(`${base}/commits?per_page=5`);
  if (repo.loading) return <Spinner />;
  if (repo.error) return <ErrorMessage message={repo.error} />;
  return <Out data={{ repo: repo.data.full_name, stars: repo.data.stargazers_count, commits: commits.data?.map((c) => c.commit.message.split('\n')[0]) }} />;
}

export default function RepoPage() {
  const [url] = useState('/repos/ahmad02072006/web-programming-class');
  const params = matchPath('/repos/:owner/:name', url)?.params;
  return (
    <div className="stack">
      <Out data={{ url, params }} />
      {params ? <Repo {...params} /> : <ErrorMessage message="The repository URL did not match the expected pattern." />}
    </div>
  );
}
