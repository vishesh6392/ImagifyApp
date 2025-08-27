import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
    <div className='md:flex flex-row gap-4 '>
     <img src={assets.logo} alt='' className='w-30 sm:w-32 lg:w-40 md:w-30 h-20'/>
     <h1 className='mt-8 text-black' > |   All right reserved. copyrights 2025 @imagify </h1>
     <div className='flex gap-4  ml-auto mt-10 sm:mt-0'>
        <img src={assets.facebook_icon} alt='' className='w-10 h-10'/>
        <img src={assets.instagram_icon} alt='' className='w-10 h-10'/>
        <img src={assets.twitter_icon} alt='' className='w-10 h-10'/>
     </div>
    </div>
  )
}

export default Footer
