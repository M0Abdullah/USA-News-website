import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import Bookmarks from './pages/Bookmarks';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="app">
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<Category />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
      
      <footer className="footer container">
        <div className="footer-content">
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Pulse News. All rights reserved.
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </footer>
      
      <style>{`
        .footer {
          margin-top: 4rem;
          padding: 3rem 0;
          border-top: 1px solid var(--border);
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-tertiary);
          font-size: 0.9rem;
        }
        .footer-links {
          display: flex;
          gap: 2rem;
        }
        @media (max-width: 600px) {
          .footer-content {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
