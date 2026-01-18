import React from 'react';
import { FaArrowRight, FaCalendarAlt, FaUser } from 'react-icons/fa';

const BlogSection = () => {
  const posts = [
    {
      title: "Mastering React 19: What's New?",
      excerpt: "Explore the latest features in React 19 and how they can improve your development workflow.",
      date: "Oct 24, 2025",
      author: "Ahmed Mostafa",
      category: "Development"
    },
    {
      title: "The Rise of Glassmorphism in 2026",
      excerpt: "Why modern interfaces are shifting towards glassmorphic design systems for a premium feel.",
      date: "Oct 20, 2025",
      author: "Sara Smith",
      category: "Design"
    },
    {
      title: "How to Build a Learning Habit",
      excerpt: "Consistency is key to mastering new skills. Here are 5 tips to stay focused and motivated.",
      date: "Oct 15, 2025",
      author: "John Doe",
      category: "Education"
    }
  ];

  return (
    <section className="blog-section" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
          <div>
            <span className="gradient-text" style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.875rem' }}>Platform Records</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Latest from <span className="gradient-text">the Blog</span></h2>
          </div>
          <button style={{ 
            background: 'none', 
            border: '1px solid var(--glass-border)', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '1rem', 
            color: 'var(--text-primary)',
            fontWeight: '600'
          }}>
            View All Posts
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {posts.map((post, i) => (
            <article key={i} className="glass" style={{ borderRadius: '2rem', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '2.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                  <span style={{ 
                    background: 'rgba(99, 102, 241, 0.1)', 
                    color: 'var(--primary)', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '1rem', 
                    fontWeight: '700' 
                  }}>
                    {post.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <FaCalendarAlt />
                    <span>{post.date}</span>
                  </div>
                </div>
                
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', lineHeight: 1.3 }}>{post.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>{post.excerpt}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <FaUser />
                    <span>{post.author}</span>
                  </div>
                  <a href="#" className="gradient-text" style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Read More <FaArrowRight fontSize="0.75rem" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
