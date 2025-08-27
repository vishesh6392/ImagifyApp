import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

function Testimonials() {
  return (
    <div>
        <h1 className='text-3xl text-black font-bold text-center mt-10`'>Customer Testimonials</h1>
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
            <div className='flex flex-col
                  items-center p-10'>
            <h1 className='text-5xl md:text-5xl lg:text-6xl sm:text-3xl text-black
             font-bold text-center mt-10 mb-10'>See The Magic ,Try It Now</h1>
             <button className='bg-black text-white font-semibold
              w-auto px-12 py-2.5 items-center rounded-lg mt-6
              hover:bg-white hover:text-black hover:scale-110 duration-700'>
                Generate Image
                <img src={assets.star_group} alt=''
                 className='w-6 inline-block ml-2'/>
                </button>
            </div>
          
        </div>
    </div>
  )
}

export default Testimonials
