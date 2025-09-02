import React, { useContext } from 'react'
import { assets, testimonialsData } from '../assets/assets'
import {motion} from 'framer-motion'

function Testimonials() {
  
  return (
    <motion.div
     initial={{opacity:0,y:100}}
     transition={{duration:1}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}>
        <h1 className='text-3xl text-black font-bold text-center mt-10'>Customer Testimonials</h1>
        <p className='text-md text-bold text-center mt-5'>What our users are saying</p>
        <div className='flex flex-wrap justify-center gap-10 mt-10 mb-20'>
            {testimonialsData.map((item,index)=>(
                <div key={index} className='flex flex-col
                 rounded-lg shadow-lg items-center p-6
                 bg-white text-black w-80 mb-10'>
                    <img src={item.image} alt=''
                    className=''/>
                    <h2 className='text-blue-600 text-xl font-bold'>{item.name}</h2>
                    <h2>{item.role}</h2>
                    <div className='inline-flex mt-2 mb-4 gap-1'>
                    {[...Array(item.stars)].fill().map((_, i) => (
                       <img key={i} src={assets.rating_star} alt="" className="w-4" />
                          ))}
                          </div>

                    <p className='text-center'>{item.text}</p>
                </div>
            ))}
    
        </div>
    </motion.div>
  )
}

export default Testimonials
