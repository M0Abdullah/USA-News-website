import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Bookmark, LogOut, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import profileImg from '../assets/profile.jpg';
import './UserDropdown.css';

const UserDropdown = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const menuItems = [
    { icon: <User size={18} />, label: 'My Profile', path: '/profile' },
    { icon: <Bookmark size={18} />, label: 'Saved Articles', path: '/bookmarks' },
    { icon: <Shield size={18} />, label: 'Privacy Settings', path: '/settings' },
    { icon: <Settings size={18} />, label: 'Preferences', path: '/settings' },
  ];

  return (
    <motion.div 
      className="user-dropdown glass"
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <div className="dropdown-header">
        <div className="user-avatar-large">
          <img src={profileImg} alt="Muhammad Abdullah" className="avatar-img" />
        </div>
        <div className="user-info">
          <span className="user-name">Muhammad Abdullah</span>
          <span className="user-email">ranaabdullah484401@gmail.com</span>
        </div>
      </div>
      
      <div className="dropdown-divider"></div>
      
      <div className="dropdown-menu">
        {menuItems.map((item, index) => (
          <Link 
            key={index} 
            to={item.path} 
            className="dropdown-item"
            onClick={onClose}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
      
      <div className="dropdown-divider"></div>
      
      <button className="dropdown-item logout-btn">
        <LogOut size={18} />
        <span>Sign Out</span>
      </button>
    </motion.div>
  );
};

export default UserDropdown;
