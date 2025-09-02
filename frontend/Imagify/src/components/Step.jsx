import React from 'react'
import { stepsData } from '../assets/assets'
import {motion} from 'framer-motion'
function Step() {
  return (
    <motion.div
     initial={{opacity:0,y:100}}
     transition={{duration:1}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}

     
     className=' flex flex-col items-center my-32'>
         <h1 className='text-black text-3xl font-bold mb'>How it works</h1>
            <p className='text-gray-600'>Follow these simple steps to create your AI-generated images:</p>
            <div className='space-y-4 w-full max-w-3xl text-sm mt-10  mb-2'>
                  {stepsData.map((item,index)=>(
                    <div key={index} 
                    className='flex items-center gap-5 p-4 px-6  
                       shadow-md boader cursor-pointer hover:scale-[1.02]
                        transition-all duration-300 rounded-lg'>
                        <img width={20} src={item.icon} alt='' className='w-10 mx-10'/>
                        <div>
                            <h2 className='text-xl,font-medium text-gray-800 font-semibold '>{item.title}</h2>
                            <p className='text-gray-400'>{item.description}</p>
                        </div>
                    </div>))}
             </div>       
    </motion.div>
    )
}

export default Step

