import React from 'react'

const About = () => {
  return (
    <div className="container" style={{ paddingBottom: '5rem', paddingTop: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <div className="about-visual">
          <div className="glass" style={{ borderRadius: '3rem', overflow: 'hidden', padding: '1rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))' }}>
            <img 
              src="/platform_branding_image.png" 
              alt="Platform Branding" 
              style={{ width: '100%', height: 'auto', display: 'block' }} 
            />
          </div>
        </div>
        
        <div className="about-text">
          <span className="gradient-text" style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Who We Are</span>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Empowering Your <br />
            <span className="gradient-text">Success Story</span>
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            SkillWave is more than just a platform; it's a launchpad for your career. We combine industry-leading expertise with cutting-edge technology to provide a learning experience that's both effective and inspiring.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>10k+</h4>
              <p style={{ fontSize: '0.85rem' }}>Active Students</p>
            </div>
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem' }}>
              <h4 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>500+</h4>
              <p style={{ fontSize: '0.85rem' }}>Expert Mentors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
