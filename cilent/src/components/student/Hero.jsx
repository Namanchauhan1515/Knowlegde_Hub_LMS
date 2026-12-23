
import React from 'react'
import { assets } from '../../assets/assets'
import SearchBar from './SearchBar'

const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-cyan-100/70 via-white to-white'>

<h1 className='text-4xl md:text-5xl relative font-extrabold text-gray-800 max-w-5xl mx-auto leading-tight tracking-tight'>
  Discover new skills, explore exciting courses, and build the future you've always dreamed of.

  <span className='text-blue-600 font-black'>
    Let's make learning meaningful together.
  </span>

  <img
    src={assets.sketch}
    alt="Sketch"
    className='md:block hidden absolute -bottom-7 right-0 w-28'
  />
</h1>

  <p className='md:block hidden text-gray-500 max-w-2xl mx-auto leading-7 text-base'>
  Explore expert-led courses, develop in-demand skills, and gain practical knowledge at your own pace. Start learning today and build a brighter future with KnowledgeHub!
</p>

  <p className='md:hidden text-gray-500 max-w-sm mx-auto leading-7 text-sm'>
  Learn new skills, explore exciting courses, and grow with KnowledgeHub. Your learning journey starts here!
</p>
<SearchBar/>

    </div>
  )
}

export default Hero
