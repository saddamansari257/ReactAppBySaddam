import { useState, useEffect, useCallback } from 'react';
import { getDateTenDaysAgo } from '../utils/dateUtils';

const useRepositories = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchRepositories = useCallback(async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);

      const dateTenDaysAgo = getDateTenDaysAgo();
      const response = await fetch(
        `https://api.github.com/search/repositories?q=created:>${dateTenDaysAgo}&sort=stars&order=desc&page=${pageNum}`
      );

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (pageNum === 1) {
        setRepos(data.items);
      } else {
        setRepos(prevRepos => [...prevRepos, ...data.items]);
      }

      setHasMore(data.items.length > 0 && pageNum < 10);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepositories(1);
  }, [fetchRepositories]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchRepositories(nextPage);
    }
  }, [loading, hasMore, page, fetchRepositories]);

  const refresh = useCallback(() => {
    setPage(1);
    setHasMore(true);
    fetchRepositories(1);
  }, [fetchRepositories]);

  return {
    repos,
    loading,
    error,
    hasMore,
    loadMore,
    refresh
  };
};

export default useRepositories;