import React from 'react';
import { Link } from 'react-router-dom';

const MyCoursesList = ({ courses, removeFromMyCourses }) => {
  if (courses.length === 0) {
    return (
      <p style={{ fontSize: '18px', color: '#666', textAlign: 'center', marginTop: '40px' }}>
        📝 You have no saved courses yet.
      </p>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem',
      }}
    >
      {courses.map((course) => (
        <div
          key={course.id}
          className="glass"
          style={{
            borderRadius: '1.5rem',
            padding: '1.5rem',
            transition: 'transform 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          <img
            src={course.image}
            alt={course.title}
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '1rem',
              marginBottom: '1rem',
            }}
          />
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{course.title}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {course.instructor}
          </p>

          <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link
              to={`/course/${course.id}`}
              className="gradient-text"
              style={{ fontWeight: 'bold' }}
            >
              Continue Learning →
            </Link>

            <button
              onClick={() => removeFromMyCourses(course.id)}
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                padding: '0.50rem 1rem',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: '0.75rem',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)')}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyCoursesList;
