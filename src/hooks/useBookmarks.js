import { useState, useEffect } from 'react';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('pulse_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pulse_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (article) => {
    setBookmarks((prev) => {
      // Avoid duplicates based on URL
      if (prev.some((b) => b.url === article.url)) return prev;
      return [article, ...prev];
    });
  };

  const removeBookmark = (url) => {
    setBookmarks((prev) => prev.filter((b) => b.url !== url));
  };

  const isBookmarked = (url) => {
    return bookmarks.some((b) => b.url === url);
  };

  const toggleBookmark = (article) => {
    if (isBookmarked(article.url)) {
      removeBookmark(article.url);
      return false; // Removed
    } else {
      addBookmark(article);
      return true; // Added
    }
  };

  return { bookmarks, toggleBookmark, isBookmarked };
};
