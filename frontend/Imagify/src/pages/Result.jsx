import React from 'react'
import { assets } from '../assets/assets'

function Result() {
  return (
    <div >
      <img src={assets.sample_img_1} alt='' className='w-40 sm:w-70
       md:w-40 lg:w-70 mx-auto mt-20'/>
       <div className='flex flex-col justify-center items-center'>
        <div className=' flex 
        items-center w-full sm:w-3/4 md:w-1/2 lg:w-1/2
         bg-[#585f5e] text-white rounded-full mt-10 mb-20 ' >
        < input type='text' placeholder='Describe your image'
          className='w-full outline-none px-10'/>
         <button className='bg-black text-white font-semibold
          w-auto px-10 py-4  items-center rounded-full
          hover:scale-105 shadow-xl cursor-pointer 
          transition-all duration-700 '>
            Generate
         </button>
       </div>
       </div>
       
    </div>
  )
}

export default Result
