import React, { useEffect, useState } from 'react'
import courses from '../data/courses.json'
import MyCoursesList from '../components/MyCoursesList'

const MyCourses = () => {
  const [myCourses, setMyCourses] = useState([])

  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem('myCourses')) || []
    const savedCourses = courses.filter(course => savedIds.includes(course.id))
    setMyCourses(savedCourses)
  }, [])

  const removeFromMyCourses = (id) => {
    const updated = myCourses.filter(course => course.id !== id)
    setMyCourses(updated)
    localStorage.setItem('myCourses', JSON.stringify(updated.map(c => c.id)))
  }

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
        My <span className="gradient-text">Enrolled Courses</span>
      </h1>
      <MyCoursesList courses={myCourses} removeFromMyCourses={removeFromMyCourses} />
    </div>
  )
}

export default MyCourses
