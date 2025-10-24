import React, { useEffect, useRef } from 'react';
import RepoCard from './RepoCard';
import LoadingSpinner from './LoadingSpinner';
import '../styles/App.css';

const RepoList = ({ repos, loading, hasMore, onLoadMore }) => {
  const observerRef = useRef();
  const lastRepoElementRef = useRef();

  useEffect(() => {
    if (loading) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        onLoadMore();
      }
    });

    if (lastRepoElementRef.current) {
      observerRef.current.observe(lastRepoElementRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loading, hasMore, onLoadMore, repos]);

  if (repos.length === 0 && !loading) {
    return (
      <div className="no-repos">
        <p>No repositories found for the last 10 days.</p>
      </div>
    );
  }

  return (
    <div className="repo-list">
      {repos.map((repo, index) => {
        if (index === repos.length - 1) {
          return (
            <div key={repo.id} ref={lastRepoElementRef}>
              <RepoCard repo={repo} />
            </div>
          );
        }
        return <RepoCard key={repo.id} repo={repo} />;
      })}
      
      {loading && <LoadingSpinner />}
      
      {!hasMore && repos.length > 0 && (
        <div className="end-message">
          <p>You've reached the end of the list!</p>
        </div>
      )}
    </div>
  );
};

export default RepoList;