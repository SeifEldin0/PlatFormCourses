// src/components/CourseCard.jsx
import React from 'react'
import { Link } from 'react-router-dom'

const CourseCard = ({ id, title, description, instructor, image, level, category, rating }) => {
  const addToMyCourses = (id) => {
    const existing = JSON.parse(localStorage.getItem('myCourses')) || []
    if (!existing.includes(id)) {
      existing.push(id)
      localStorage.setItem('myCourses', JSON.stringify(existing))
      alert("✅ Course added to My Courses!")
    } else {
      alert("⚠️ Already added.")
    }
  }

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '12px',
      overflow: 'hidden',
      width: '300px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      margin: '16px',
      transition: 'transform 0.2s ease',
      backgroundColor: 'rgba(105, 110, 47, 0.64)'
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <img
        src={image}
        alt={title}
        style={{ width: '100%', height: '180px', objectFit: 'cover' }}
      />

      <div style={{ padding: '16px', textAlign: 'left' }}>
        <h2 style={{ fontSize: '20px', margin: '0 0 8px' }}>{title}</h2>
        <p style={{ margin: '4px 0' }}><strong>👨‍🏫 Instructor:</strong> {instructor}</p>
        <p style={{ margin: '4px 0' }}><strong>🎯 Level:</strong> {level}</p>
        <p style={{ margin: '4px 0' }}><strong>⭐ Rating:</strong> {rating}</p>
        <p style={{ margin: '12px 0', color: 'rgba(147, 152, 109, 1)' }}>{description.slice(0, 80)}...</p>
        <p style={{ margin: '4px 0' }}><strong>📚 Category:</strong> {category}</p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link
            to={`/course/${id}`}
            style={{
              backgroundColor: 'rgba(110, 83, 47, 0.8)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px'
            }}
          >
            🔍 View Details
          </Link>

          <button
            onClick={() => addToMyCourses(id)}
            style={{
              backgroundColor: 'rgba(167, 131, 82, 0.8)',
              color: '#fff',
              padding: '6px 12px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ➕ Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
