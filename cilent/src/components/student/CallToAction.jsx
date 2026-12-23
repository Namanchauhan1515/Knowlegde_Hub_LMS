import React from 'react'
import { assets } from '../../assets/assets'
const CallToAction = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-4 pt-10 pb-24 px-8 md:px-0'>
      <h1 className='text-xl  md:text-4xl font-semibold text-gray-800'>Learn anything, anywhere</h1>
      <p className ='text-gray-600 sm:text-sm'>Ready to grow your skills? Join KnowledgeHub, explore exciting courses, and take the first step toward a brighter future.</p>
      <div className='flex items-center font-medium gap-6 mt-4'>
        <button className='px-10 py-3 rounded-md text-white bg-blue-600 '>Get started</button>
        <button className='flex items-center gap-1 text-blue-600 font-semibold hover:underline'>
          Learn more <img src={assets.arrow_icon} alt="arrow_icon"/> 
        </button>
      </div>
    </div>
  )
}

export default CallToAction
