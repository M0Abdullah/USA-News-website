import React from 'react';
import { motion } from 'framer-motion';
import { useNewsFetch } from '../hooks/useNewsFetch';
import NewsCard from '../components/NewsCard';
import { SkeletonGrid } from '../components/SkeletonLoader';
import { TrendingUp, RefreshCw } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { news, loading, error, refetch } = useNewsFetch('headlines');

  return (
    <div className="home-page container">
      <section className="hero">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TrendingUp size={14} /> Trending Story
        </motion.div>
        
        <motion.h1 
          className="hero-title gradient-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Pulse: Stay Informed with Real-Time News
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          The most sophisticated news portal for the modern professional. Curated stories from trusted global sources, updated every second.
        </motion.p>
      </section>

      <div className="section-header">
        <h2 className="section-title">Latest Headlines</h2>
        <button className="icon-btn" onClick={refetch} title="Refresh news">
          <RefreshCw size={18} className={loading ? 'spinning' : ''} />
        </button>
      </div>

      {loading ? (
        <SkeletonGrid count={8} />
      ) : error ? (
        <div className="error-container">
          <p>{error}</p>
          <button className="primary-btn" onClick={refetch}>Try Again</button>
        </div>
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

export default Home;
