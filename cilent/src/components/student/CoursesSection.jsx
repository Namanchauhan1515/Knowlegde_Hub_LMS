import React from 'react'
import { useContext } from 'react'
import {Link} from 'react-router-dom'
import  {AppContext} from '../../context/AppContext'
import CourseCard from './CourseCard'
const CoursesSection = () => {
  const {allCourses} = useContext(AppContext)
  return (
    <div className='py-16 md:px-40 px-8'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2>
      <p className='text-sm md:text-base text-grey-500 mt-3'>Discover a variety of carefully curated courses designed to help you build new skills, 
        expand your knowledge, <br/>and achieve your career goals. Start learning something new today!</p>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 md:px-0 md:my-16 my-10 gap-4'>
      {allCourses.slice(0,4).map((course,index) => (
          <CourseCard key={index} course={course}/>
    ))}
</div>
    

  <Link
  to={"/course-list"}onClick={() => scrollTo(0, 0)}
  className="border border-gray-400 text-gray-600 px-10 py-3 rounded-full mt-8 inline-block"
>
  show all courses
  </Link>
    </div>
  )
}

export default CoursesSection
