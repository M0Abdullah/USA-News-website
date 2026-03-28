import { useState, useEffect, useCallback } from 'react';
import { fetchTopHeadlines, fetchByCategory } from '../services/newsApi';

export const useNewsFetch = (type = 'headlines', category = 'general') => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (type === 'headlines') {
        data = await fetchTopHeadlines();
      } else if (type === 'category') {
        data = await fetchByCategory(category);
      }
      
      if (data && data.articles) {
        setNews(data.articles);
      }
    } catch {
      setError('Failed to fetch news. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [type, category]);

  useEffect(() => {
    getNews();
  }, [getNews]);

  return { news, loading, error, refetch: getNews };
};
