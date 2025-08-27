import React from 'react'
import { assets } from '../assets/assets'

function Header() {
  return (
    <div className='flex flex-col justify-center items-center mt-10 gap-6'>

      <div className='text-neutral-700 shadow-2xl bg-[#bbd4d4] 
      rounded-full inline-flex py-3 px-4 gap-3'>
        <p> Choose best prompt to generate Image </p>
        <img src={assets.star_icon} alt='' className='w-6'/>
      </div>

      <div className='text-center'>
        <h1 className='text-3xl max-w-[300px] sm:text-5xl sm:max-w-[590px]
             mx-auto md:text-5xl  text-center text-gray-800'>
             Turn your text into
         <span className='text-blue-600'>stunning images</span>
          with AI
        </h1>

        <p className='text-gray-600 text-center mx-auto mt-4
        max-w-[600px]'>
           Create high-quality images in seconds
           with Imagify's AI-powered image generator.
           Transform your ideas into stunning visuals effortlessly.
         </p>

         <button className='bg-black text-white font-semibold
          w-auto px-12 py-2.5 items-center rounded-lg mt-6 
          hover:scale-105 shadow-2xl cursor-pointer 
          transition-all duration-700'>
            Generate Image
         <img src={assets.star_group} alt=''
          className='w-6 inline-block ml-2'/>
         </button>

         <div className='flex gap-2 sm:gap-6 justify-center mt-10 overflow-x-auto'>
            {Array(6).fill('').map((item,index)=>(
                <img src={index%2===0?assets.sample_img_1:assets.sample_img_2} alt='' key={index} 
                  className='w-10 sm:w-20 md:w-30 lg:w-40 cursor-pointer'/>
            ))}
         </div>

         <p className='text-gray-700 text-center mt-6 text-sm'>
             Generate image from Imagify
         </p>
      </div>
    </div>
  )
}

export default Header
