import React from 'react';
import { useBookmarks } from '../hooks/useBookmarks';
import NewsCard from '../components/NewsCard';
import { motion } from 'framer-motion';
import { Bookmark, Inbox } from 'lucide-react';
import './Bookmarks.css';

const Bookmarks = () => {
  const { bookmarks } = useBookmarks();

  return (
    <div className="bookmarks-page container">
      <header className="bookmarks-header">
        <div className="header-info">
          <motion.h1 
            className="bookmarks-title gradient-text"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Saved Articles
          </motion.h1>
          <p className="bookmarks-subtitle">
            Your personal collection of must-read stories and trending headlines.
          </p>
        </div>
        <div className="bookmarks-count glass">
          <Bookmark size={20} />
          <span>{bookmarks.length} Saved</span>
        </div>
      </header>

      {bookmarks.length === 0 ? (
        <motion.div 
          className="empty-state glass"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Inbox size={64} className="empty-icon" />
          <h3>No bookmarks yet</h3>
          <p>Start exploring and save articles you want to read later.</p>
          <a href="/" className="primary-btn">Explore News</a>
        </motion.div>
      ) : (
        <div className="news-grid">
          {bookmarks.map((article, index) => (
            <NewsCard key={article.url} article={article} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
