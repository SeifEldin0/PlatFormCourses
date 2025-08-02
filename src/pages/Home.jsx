import React, { useState } from 'react'
import courses from '../data/courses.json'
import CourseCard from '../components/CourseCard'
import SearchBar from '../components/SearchBar'

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ padding: '20px'}}>
      <h1 style={{color: 'rgba(105, 110, 47, 0.64)'}}>All Courses</h1>
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 2fr))', gap: '20px' }}>
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            instructor={course.instructor}
            image={course.image}
            level={course.level}
            category={course.category}
            rating={course.rating}
            syllabus={course.syllabus}
          />
        ))}
      </div>
    </div>
  )
}

export default Home
