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
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        padding: '20px',
      }}
    >
      {courses.map((course) => (
        <div
          key={course.id}
          style={{
            backgroundColor: 'rgba(105, 110, 47, 0.64)',
            border: '1px solid rgba(191, 206, 75, 0.4)',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.05)',
            transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <img
            src={course.image}
            alt={course.title}
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '8px',
              marginBottom: '12px',
            }}
          />
          <h2 style={{ fontSize: '20px', color: 'rgba(147, 152, 109, 1)', marginBottom: '6px' }}>{course.title}</h2>
          <p style={{ marginBottom: '8px', color: '#666' }}>
            <strong>Instructor:</strong> {course.instructor}
          </p>

          <Link
            to={`/course/${course.id}`}
            style={{
              display: 'inline-block',
              marginBottom: '10px',
              color: 'rgba(191, 206, 75, 1)',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            🔍 View Details
          </Link>

          <br />

          <button
            onClick={() => removeFromMyCourses(course.id)}
            style={{
              backgroundColor: 'rgba(191, 75, 75, 0.9)',
              color: 'white',
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            ❌ Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyCoursesList;
