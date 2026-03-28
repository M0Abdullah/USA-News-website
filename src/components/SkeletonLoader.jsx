import React from 'react';
import './SkeletonLoader.css';

const SkeletonLoader = () => {
  return (
    <div className="skeleton-card glass">
      <div className="skeleton-image shimmer"></div>
      <div className="skeleton-content">
        <div className="skeleton-meta shimmer"></div>
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-text shimmer"></div>
        <div className="skeleton-footer shimmer"></div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="news-grid">
      {Array(count).fill(0).map((_, i) => (
        <SkeletonLoader key={i} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
