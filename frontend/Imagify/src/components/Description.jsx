import React from 'react'
import { assets } from '../assets/assets'
import {motion} from 'framer-motion'
function Description() {
  return (
      <motion.div
        initial={{opacity:0.2,y:100}}
        transition={{duration:2}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
       className='flex flex-col items-center
              justify-center my-24 p-6 md:px-28'>
        <h1 className='text-3xl sm:text-4xl font-bold mb-2 text-black'> Create Ai Images</h1>
        <p className='max-b-to-8 mb-10'> Turn your Imagination into visuals</p>
        <div className='flex flex-col gap-5 md:gap-14 md:flex-row items-center'>
            <img src={assets.sample_img_1} alt=''
              className='w-80 xl:w-96 rounded-lg '/>
              <div className=''>
                <h2 className='text-3xl fond-medium max-w-lg mb-4 font-semibold
                 text-black'>Introducing the Ai-Powered Text to Image Generator </h2>
                <p className='text-md font-sans mb-4 text-gray-700'>
                    Easily Bring your Ideas to life with our free
                    AI image generetor . whether you need stunning visuals or unique imagery , our tool transform your text 
                    into eye-catching images with just a few clicks . Imagine it,
                    describe it, and Watch it come to life instantly
                </p>
                <p className='text-sm font-serif text-gray-800'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Ipsum quod, earum adipisci dolorum tenetur assumenda dignissimos consequuntur officia quaerat explicabo nesciunt magnam, iusto provident praesentium, modi fugit voluptatum dolor libero.
                </p>
              </div>
        </div>
      </motion.div>


  )
}

export default Description
