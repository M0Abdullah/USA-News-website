import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Bookmark, Share2, Clock, Check } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';
import Toast from './Toast';
import { AnimatePresence } from 'framer-motion';
import './NewsCard.css';

const NewsCard = ({ article, index }) => {
  const { title, description, url, urlToImage, source, publishedAt, author } = article;
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const [isBookmarkedState, setIsBookmarkedState] = React.useState(isBookmarked(url));
  const [toast, setToast] = React.useState(null);

  // Format date
  const date = new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const handleBookmark = (e) => {
    e.preventDefault();
    const added = toggleBookmark(article);
    setIsBookmarkedState(added);
    setToast({
      message: added ? 'Added to Bookmarks' : 'Removed from Bookmarks',
      type: 'success'
    });
  };

  const handleShare = async (e) => {
    e.preventDefault();
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });
        setToast({ message: 'Article Shared!', type: 'success' });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.log('Share failed:', err);
          setToast({ message: 'Sharing failed', type: 'error' });
        }
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(url);
      setToast({ message: 'Link copied to clipboard!', type: 'info' });
    }
  };

  return (
    <motion.div 
      className="news-card glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <div className="card-image-container">
        {urlToImage ? (
          <img src={urlToImage} alt={title} className="card-image" />
        ) : (
          <div className="card-image-placeholder shimmer"></div>
        )}
        <div className="card-badge">{source?.name || 'News'}</div>
      </div>
      
      <div className="card-content">
        <div className="card-meta">
          <span className="card-date"><Clock size={12} /> {date}</span>
          {author && <span className="card-author">• {author.split(',')[0]}</span>}
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description?.length > 150 ? `${description.slice(0, 150)}...` : description}</p>
        
        <div className="card-actions">
          <a href={url} target="_blank" rel="noopener noreferrer" className="read-more">
            Read Article <ExternalLink size={14} />
          </a>
          <div className="action-icons">
            <button 
              className={`icon-btn-small ${isBookmarkedState ? 'active' : ''}`}
              onClick={handleBookmark}
              title={isBookmarkedState ? 'Remove Bookmark' : 'Bookmark Article'}
            >
              <Bookmark size={16} fill={isBookmarkedState ? 'currentColor' : 'none'} />
            </button>
            <button 
              className="icon-btn-small" 
              onClick={handleShare}
              title="Share Article"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default NewsCard;
