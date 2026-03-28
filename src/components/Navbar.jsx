import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Newspaper, Search, Menu, X, Bell, User, Bookmark } from 'lucide-react';
import UserDropdown from './UserDropdown';
import profileImg from '../assets/profile.jpg';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Headlines', path: '/' },
    { name: 'Business', path: '/category/business' },
    { name: 'Technology', path: '/category/technology' },
    { name: 'Sports', path: '/category/sports' },
    { name: 'Health', path: '/category/health' },
    { name: 'Saved', path: '/bookmarks' },
  ];

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <Newspaper className="logo-icon" />
          <span className="logo-text gradient-text">PULSE</span>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-links desktop-only">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions desktop-only">
          <button className="icon-btn"><Search size={20} /></button>
          <button className="icon-btn"><Bell size={20} /></button>
          <div className="user-menu-container">
            <button 
              className="user-profile"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <img src={profileImg} alt="Muhammad Abdullah" className="nav-avatar-img" />
            </button>
            <AnimatePresence>
              {isUserMenuOpen && (
                <UserDropdown 
                  isOpen={isUserMenuOpen} 
                  onClose={() => setIsUserMenuOpen(false)} 
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="mobile-toggle mobile-only" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="mobile-menu glass"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                className="mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
