import React, { useState, useEffect, useRef } from 'react'
import courses from '../data/courses.json'
import CourseCard from '../components/CourseCard'
import SearchBar from '../components/SearchBar'
import Hero from '../components/Hero'
import TeacherCard from '../components/TeacherCard'
import WhoWeAre from '../components/WhoWeAre'
import Testimonials from '../components/Testimonials'
import BlogSection from '../components/BlogSection'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const gridRef = useRef(null)
  const instructorRef = useRef(null)

  const instructors = [
    { name: "Ahmed Mostafa", role: "Vite & React Expert", bio: "Teaching frontend development for over 8 years with a focus on performance." },
    { name: "John Doe", role: "JS Architect", bio: "Specialized in deep JavaScript concepts and scalable application design." },
    { name: "Jane Smith", role: "UI/UX Mentor", bio: "Award-winning designer helping students create beautiful, usable interfaces." }
  ];

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const cards = gridRef.current.children;
    gsap.fromTo(cards, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%'
        }
      }
    );
  }, [filteredCourses]);

  return (
    <div className="home-page">
      <Hero />
      
      <WhoWeAre />

      <div className="container" style={{ padding: '4rem 0 6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', gap: '1rem' }}>
          <h2 style={{ fontSize: '2.5rem' }}>Popular <span className="gradient-text">Courses</span></h2>
          <div style={{ width: '100%', maxWidth: '300px' }}>
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>
        </div>

        <div 
          ref={gridRef}
          className="fluid-grid"
        >
          {filteredCourses.map((course) => (
            <div key={course.id}>
              <CourseCard {...course} />
            </div>
          ))}
        </div>
      </div>

      <section style={{ padding: '6rem 0', background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Meet the <span className="gradient-text">Experts</span></h2>
            <p style={{ color: 'var(--text-secondary)' }}>Learn from the best in the industry.</p>
          </div>
          <div className="fluid-grid">
            {instructors.map((t, i) => (
              <TeacherCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <BlogSection />
    </div>
  )
}

export default Home
