import React from 'react';
import { useParams } from 'react-router-dom';
import { useNewsFetch } from '../hooks/useNewsFetch';
import NewsCard from '../components/NewsCard';
import { SkeletonGrid } from '../components/SkeletonLoader';
import { motion } from 'framer-motion';
import './Category.css';

const Category = () => {
  const { id } = useParams();
  const { news, loading, error } = useNewsFetch('category', id);

  return (
    <div className="category-page container">
      <header className="category-header">
        <motion.h1 
          className="category-title gradient-text"
          key={id} // Force animation on category change
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {id.charAt(0).toUpperCase() + id.slice(1)} News
        </motion.h1>
        <p className="category-subtitle">
          Explore the latest stories in {id} from top-tier journalism outlets across the globe.
        </p>
      </header>

      {loading ? (
        <SkeletonGrid count={6} />
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <div className="news-grid">
          {news.map((article, index) => (
            <NewsCard key={index} article={article} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
