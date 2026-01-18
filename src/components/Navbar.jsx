import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { FaBookOpen, FaHome, FaInfoCircle, FaLaptopCode, FaUserCircle, FaExchangeAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const navRef = useRef(null);
  const location = useLocation();
  const { role, switchRole } = useAuth();

  const handleRoleToggle = () => {
    const roles = ['student', 'teacher', 'admin', 'super_admin'];
    const nextIndex = (roles.indexOf(role) + 1) % roles.length;
    switchRole(roles[nextIndex]);
  };

  useEffect(() => {
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
    );
  }, []);

  return (
    <nav className="navbar glass" ref={navRef}>
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <FaLaptopCode className="logo-icon" />
          <span className="gradient-text">PlatForm</span>
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              <FaHome /> <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/my-courses" className={location.pathname === '/my-courses' ? 'active' : ''}>
              <FaBookOpen /> <span>My Courses</span>
            </Link>
          </li>
          <li>
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
              <FaInfoCircle /> <span>About</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              <FaUserCircle /> <span style={{ textTransform: 'capitalize' }}>{role.replace('_', ' ')}</span>
            </Link>
          </li>
          <li>
            <button 
              onClick={handleRoleToggle}
              className="role-switcher-btn"
              style={{ background: 'none', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem' }}>
              <FaExchangeAlt /> Switch
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
