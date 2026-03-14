import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Navbar.css';

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-brand-icon">🌱</span>
        <span>AgriSmart<span style={{color: 'var(--agri-green)'}}>.</span>AI</span>
      </div>
      
      <div className="nav-links">
        <a href="#home" className="nav-link">Home</a>
        <a href="#scanner" className="nav-link">Scan Crop</a>
        <a href="#supported" className="nav-link">Supported Crops</a>
        
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ color: 'var(--agri-green)', fontWeight: '600' }}>Hi, {user.name.split(' ')[0]}</span>
            <button className="nav-cta" onClick={logout} style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'var(--text-muted)' }}>
              Logout
            </button>
          </div>
        ) : (
          <button className="nav-cta" onClick={() => setIsModalOpen(true)}>Login / Register</button>
        )}
      </div>

      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </nav>
  );
};

export default Navbar;
