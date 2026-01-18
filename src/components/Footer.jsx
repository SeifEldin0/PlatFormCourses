import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaLaptopCode } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="glass" style={{ marginTop: '5rem', borderBottom: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: '3rem 3rem 0 0' }}>
      <div className="container" style={{ padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <FaLaptopCode style={{ fontSize: '2rem', color: 'var(--primary)' }} />
              <span className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: '800' }}>PlatForm</span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              The world's leading platform for learning the most in-demand technical skills. Join our community today.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaFacebook /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaTwitter /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaLinkedin /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaInstagram /></a>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Platform</h4>
            <ul style={{ display: 'grid', gap: '0.75rem' }}>
              <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>Browse Courses</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-secondary)' }}>Our Story</Link></li>
              <li><Link to="/mentors" style={{ color: 'var(--text-secondary)' }}>Mentors</Link></li>
              <li><Link to="/careers" style={{ color: 'var(--text-secondary)' }}>Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Resources</h4>
            <ul style={{ display: 'grid', gap: '0.75rem' }}>
              <li><Link to="/blog" style={{ color: 'var(--text-secondary)' }}>Blog & News</Link></li>
              <li><Link to="/help" style={{ color: 'var(--text-secondary)' }}>Help Center</Link></li>
              <li><Link to="/terms" style={{ color: 'var(--text-secondary)' }}>Terms of Service</Link></li>
              <li><Link to="/privacy" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Newsletter</h4>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
              Subscribe to get the latest updates and course offers.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="glass"
                style={{ 
                  padding: '0.75rem', 
                  borderRadius: '0.75rem', 
                  flex: 1, 
                  fontSize: '0.85rem',
                  color: 'var(--text-primary)',
                  outline: 'none'
                }} 
              />
              <button style={{ 
                background: 'var(--primary)', 
                color: 'white', 
                padding: '0.75rem 1rem', 
                borderRadius: '0.75rem',
                fontWeight: 'bold'
              }}>Join</button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <p>© 2026 SkillWave Educational Platform. Produced by Google Deepmind Team.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
