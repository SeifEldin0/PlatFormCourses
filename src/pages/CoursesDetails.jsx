import React from 'react'
import { Link, useParams } from 'react-router-dom'
import courses from '../data/courses.json'

const CourseDetails = () => {
  const { id } = useParams()
  const course = courses.find((c) => c.id === parseInt(id))

  if (!course) return <h2 style={{ textAlign: 'center', color: '#555' }}>❌ Course not found</h2>

  return (
    <div
      style={{
        padding: '40px 20px',
        maxWidth: '900px',
        margin: '0 auto',
        backgroundColor: 'rgba(105, 110, 47, 0.64)',
        borderRadius: '16px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        color: '#333',
      }}
    >
      <h1 style={{ color: 'rgba(147, 152, 109, 1)', marginBottom: '20px' }}>{course.title}</h1>

      <img
        src={course.image}
        alt={course.title}
        style={{
          width: '100%',
          maxHeight: '400px',
          objectFit: 'cover',
          borderRadius: '12px',
          marginBottom: '24px',
        }}
      />

      <div style={{ fontSize: '16px', lineHeight: '1.6' }}>
        <p><strong>👨‍🏫 Instructor:</strong> {course.instructor}</p>
        <p><strong>🎯 Level:</strong> {course.level}</p>
        <p><strong>📂 Category:</strong> {course.category}</p>
        <p><strong>⏱️ Duration:</strong> {course.duration}</p>
        <p><strong>⭐ Rating:</strong> {course.rating}</p>
        <p><strong>📝 Description:</strong> {course.description}</p>

        <h3 style={{ marginTop: '30px', color: 'rgba(147, 152, 109, 1)' }}>📚 Syllabus:</h3>
        <ul style={{ paddingLeft: '20px' }}>
          {course.syllabus.map((item, index) => (
            <li key={index} style={{ marginBottom: '8px' }}>
              📘 {item}
            </li>
          ))}
        </ul>
        <Link to="/">
          <button
            style={{
              backgroundColor: 'rgba(110, 83, 47, 0.8)',
              color: '#fff',
              padding: '10px 20px',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              marginTop: '20px',
            }}
          >
            🔙 Back to Courses
          </button>

        </Link>
      </div>
    </div>
  )
}

export default CourseDetails
