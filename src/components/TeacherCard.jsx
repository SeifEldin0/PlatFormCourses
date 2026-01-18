import React from 'react';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const TeacherCard = ({ name, role, bio, image }) => {
  return (
    <div className="glass" style={{ 
      padding: '2rem', 
      borderRadius: '2rem', 
      textAlign: 'center',
      transition: 'transform 0.3s ease',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ 
        width: '120px', 
        height: '120px', 
        borderRadius: '50%', 
        overflow: 'hidden', 
        marginBottom: '1.5rem',
        border: '3px solid var(--primary)'
      }}>
        <div style={{ 
          width: '100%', 
          height: '100%', 
          background: 'var(--primary-hover)', 
          color: 'white', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          fontSize: '2.5rem',
          fontWeight: 'bold'
        }}>
          {name.charAt(0)}
        </div>
      </div>
      
      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{name}</h3>
      <p className="gradient-text" style={{ fontWeight: '700', marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase' }}>{role}</p>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem', flex: 1 }}>{bio}</p>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaTwitter /></a>
        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaLinkedin /></a>
        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}><FaGithub /></a>
      </div>
    </div>
  );
};

export default TeacherCard;
