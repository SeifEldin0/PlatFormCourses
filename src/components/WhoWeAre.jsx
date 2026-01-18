import React, { useState, useEffect } from 'react';
import { FaRocket, FaShieldAlt, FaUsers } from 'react-icons/fa';
import courses from '../data/courses.json';

const WhoWeAre = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const carouselImages = courses.slice(0, 5).map(c => c.image);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const features = [
    { icon: <FaRocket />, title: 'Fast Learning', desc: 'Accelerated curriculum designed for immediate impact.' },
    { icon: <FaShieldAlt />, title: 'Industry Expert', desc: 'Courses crafted by top professionals in the field.' },
    { icon: <FaUsers />, title: 'Active Community', desc: 'Join thousands of students and grow together.' }
  ];

  return (
    <section className="who-we-are" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div className="who-we-are-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <span className="gradient-text" style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.875rem' }}>Our Mission</span>
            <h2 style={{ fontSize: '3.5rem', marginTop: '1rem', marginBottom: '2rem', lineHeight: 1.1 }}>
              Empowering the next <br /> 
              generation of developers.
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              At SkillWave, we bridge the gap between academic theory and professional practice. 
              Our platform provides the tools, mentorship, and community needed to master complex technologies.
            </p>
            <div style={{ display: 'grid', gap: '2rem' }}>
              {features.map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ 
                    fontSize: '1.5rem', 
                    color: 'var(--primary)', 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '1rem', 
                    background: 'rgba(99, 102, 241, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {f.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{f.title}</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass" style={{ height: '500px', borderRadius: '3rem', position: 'relative', overflow: 'hidden' }}>
             {carouselImages.map((img, idx) => (
               <div 
                 key={idx}
                 style={{ 
                   position: 'absolute', 
                   inset: 0, 
                   backgroundImage: `url(${img})`,
                   backgroundSize: 'cover',
                   backgroundPosition: 'center',
                   opacity: idx === currentIdx ? 1 : 0,
                   transition: 'opacity 1s ease-in-out',
                   display: 'flex',
                   alignItems: 'flex-end'
                 }}
               >
                 <div style={{ 
                   width: '100%', 
                   padding: '2rem', 
                   background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                   color: 'white',
                   fontSize: '1.25rem',
                   fontWeight: '600'
                 }}>
                   {courses[idx].title}
                 </div>
               </div>
             ))}
             
             <div style={{ 
               position: 'absolute', 
               inset: 0, 
               background: 'linear-gradient(45deg, var(--primary), var(--secondary))', 
               opacity: 0.1 
             }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
