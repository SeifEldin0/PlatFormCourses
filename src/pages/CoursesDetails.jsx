import React from 'react'
import { Link, useParams } from 'react-router-dom'
import courses from '../data/courses.json'

const CourseDetails = () => {
  const { id } = useParams()
  const course = courses.find((c) => c.id === parseInt(id))

  if (!course) return <h2 style={{ textAlign: 'center', color: '#555' }}>❌ Course not found</h2>

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem', fontWeight: '600' }}>
        ← Back to Courses
      </Link>

      <div className="course-details-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem', alignItems: 'start' }}>
        <div className="course-main">
          <h1 style={{ fontSize: '3.5rem', lineHeight: 1.2, marginBottom: '1.5rem' }}>{course.title}</h1>
          
          <div className="glass" style={{ borderRadius: '2rem', overflow: 'hidden', marginBottom: '2.5rem' }}>
            <img
              src={course.image}
              alt={course.title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <div className="course-content">
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }} className="gradient-text">Description</h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              {course.description}
            </p>

            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }} className="gradient-text">Syllabus</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {course.syllabus.map((item, index) => (
                <div key={index} className="glass" style={{ padding: '1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {index + 1}
                  </div>
                  <span style={{ fontWeight: '500' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="glass" style={{ padding: '2rem', borderRadius: '2rem', position: 'sticky', top: '100px' }}>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Instructor</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {course.instructor.charAt(0)}
              </div>
              <span style={{ fontWeight: '600', fontSize: '1.125rem' }}>{course.instructor}</span>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Level</span>
              <span style={{ fontWeight: '600' }}>{course.level}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Duration</span>
              <span style={{ fontWeight: '600' }}>{course.duration}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Rating</span>
              <span style={{ fontWeight: '600', color: '#fbbf24' }}>★ {course.rating}</span>
            </div>
          </div>

          <Link to={`/checkout/${course.id}`} style={{ width: '100%' }}>
            <button 
              style={{
                width: '100%',
                padding: '1.25rem',
                borderRadius: '1rem',
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.125rem',
                boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Buy Now - $49.99
            </button>
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default CourseDetails
