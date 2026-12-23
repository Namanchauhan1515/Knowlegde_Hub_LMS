import React from 'react'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <footer className='bg-gray-900 md:px-36 text-left w-full mt-10'>
      <div className='flex flex-col md:flex-row  items-center gap-10 md:gap-32 py-10 border-b border-white/30 item-start'>
       <div className='flex flex-col md:items-start items-center w-full'>
        <img src={assets.logo_dark} alt="Logo" className='w-40 lg:w-32 cursor-pointer'/>
        <p className='mt-6 text-center md:text-left text-sm text-white/80'>KnowledgeHub makes learning simple and accessible. Explore courses, build new skills, 
          and grow towards a brighter future!</p>
       </div>
       <div className='flex flex-col md-items-start item-center w-full'>
        <h2 className='font-semibold text-white mb-5'>Company</h2>
        <ul className='flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2'>
          <li><a href='#'>Home</a></li>
          <li><a href='#'>About us</a></li>
          <li><a href='#'>Contact us</a></li>
          <li><a href='#'>Privacy policy</a></li>

        </ul>
       </div>
       <div className='hidden md:flex flex-col item-start w-full'>
        <h2 className='font-semibold text-white mb-5'> Subscribe to our newsletter</h2>
        <p className='text-sm text-white/80'> The latest news ,articles,and resource,sent to your inbox weekly</p>
         <div className='flex items-center text-white gap-3 pt-4'>
          <input type="email" placeholder='Enter your email' 
          className='border border-grey-500/30 bg-grey-800 text-grey-500 placeholder-grey-500
          outline-none w-64 h-9 rounded px-2 text-sm'/>
          <button className='bg-blue-600 w-24 h-9 text-white rounded '>Subscribe</button>
         </div>
       </div>
    </div>
    </footer>
    
  )
}

export default Footer
