import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const reviews = [
    { 
      name: "Ahmed Khalil", 
      comment: "The React course completely changed my career path. Highly recommended!", 
      rating: 5,
      role: "Frontend Developer"
    },
    { 
      name: "Sara Mohamed", 
      comment: "Amazing content and very clear instruction. The projects are actually useful.", 
      rating: 5,
      role: "UI Designer"
    },
    { 
      name: "John Smith", 
      comment: "GSAP animations here are top-notch. Love the platform design too.", 
      rating: 4.8,
      role: "Fullstack Dev"
    }
  ];

  return (
    <section className="testimonials" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>What Our <span className="gradient-text">Students Say</span></h2>
          <p style={{ color: 'var(--text-secondary)' }}>Real feedback from real learners across the globe.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {reviews.map((r, i) => (
            <div key={i} className="glass" style={{ padding: '2.5rem', borderRadius: '2rem', position: 'relative' }}>
              <FaQuoteLeft style={{ position: 'absolute', top: '1.5rem', right: '2rem', fontSize: '2rem', opacity: 0.1 }} />
              
              <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24', marginBottom: '1rem' }}>
                {[...Array(5)].map((_, idx) => (
                  <FaStar key={idx} opacity={idx < Math.floor(r.rating) ? 1 : 0.3} />
                ))}
              </div>
              
              <p style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2rem', fontStyle: 'italic' }}>
                "{r.comment}"
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem' }}>{r.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
