import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' })
      .fromTo(textRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, '-=0.6')
      .fromTo(btnRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.4');
  }, []);

  return (
    <section className="hero" ref={heroRef} style={{ padding: '4rem 0 6rem' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 ref={titleRef} style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
          Master Your Future with <br />
          <span className="gradient-text">Premium Courses</span>
        </h1>
        <p ref={textRef} style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-secondary)', 
          maxWidth: '700px', 
          margin: '0 auto 2.5rem',
          lineHeight: 1.6 
        }}>
          Join over 10,000+ students learning the most in-demand skills from industry experts. 
          Everything you need to build a successful career.
        </p>
        <div ref={btnRef}>
          <button style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            color: 'white',
            padding: '1rem 2.5rem',
            borderRadius: '2rem',
            fontSize: '1.125rem',
            fontWeight: '700',
            boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Explore Featured Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
