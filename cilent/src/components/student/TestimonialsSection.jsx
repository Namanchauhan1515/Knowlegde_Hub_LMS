
import React from 'react'
import { dummyTestimonial } from '../../assets/assets'
import { assets } from '../../assets/assets'

const TestimonialsSection = () => {
  return (
    <div className='py-16 md:px-40 px-8'>

      <h2 className='text-3xl md:text-4xl font-bold text-gray-800 text-center'>
        Testimonials
      </h2>

      <p className='text-sm md:text-base text-gray-500 mt-3 text-center max-w-2xl mx-auto leading-relaxed'>
        Discover how KnowledgeHub is helping learners gain new skills,
        expand their knowledge, and achieve their learning goals through engaging courses and expert guidance.
      </p>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-4 md:px-0 md:my-16 my-10 gap-6'>

        {dummyTestimonial.map((testimonial, index) => (
          <div key={index} className='bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden'>

            <div className='flex items-center gap-4 px-5 py-4 bg-gray-100'>

              <img
                className='h-12 w-12 rounded-full object-cover'
                src={testimonial.image}
                alt={testimonial.name}
              />

              <div>
                <h1 className='text-sm font-bold text-gray-800'>
                  {testimonial.name}
                </h1>

                <p className='text-xs text-gray-500 mt-1'>
                  {testimonial.role}
                </p>
              </div>

            </div>

            <div className='p-5 pb-7'>

              <div className='flex gap-1'>
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={i < testimonial.rating ? assets.star : assets.star_blank}
                    alt="Star Rating"
                    className='w-3.5 h-3.5'
                  />
                ))}
              </div>

              <p className='text-sm text-gray-600 leading-6 mt-4'>
                {testimonial.feedback}
              </p>

            </div>
            <a href='#' className='flex items-center gap-1 text-blue-600 text-sm font-semibold px-5 pb-4 hover:underline'>
              Read More
            </a>
          </div>
        ))}

      </div>
    </div>
  )
}

export default TestimonialsSection
