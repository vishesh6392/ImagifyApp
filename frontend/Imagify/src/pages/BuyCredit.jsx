import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/Appcontext'


function BuyCredit() {
     const {user}=useContext(AppContext);
  return (
    <div>
      <div className='
        bg-gradient-to-b from-[#98bab7] to-[#bbd4d4] font-bold mt-20 mb-10  p-4 rounded-full'>
        <h1 className='text-center text-2xl mb-4 text-black'> OUR PLANS </h1>
        </div>
        <p className='text-center text-xl text-white'> Choose The Plan</p>
        <div className=' md:flex gap-4
         justify-center items-center mt-10 md:mb-10 sm:mb-10'>
          {plans.map((item,index)=>(
            <div key={index} className=' bg-white text-black w-80 sm:w-60 md:w-80 lg:w-80
             rounded-lg p-6 m-4  inline-block items-center text-center shadow-2xl'> 
             <img src={assets.logo_icon} alt='' className='w-6 mb-4'/>
              <h2 className='text-2xl font-bold mb-4'>{item.id}</h2>
              <p className='text-gray-600 mb-4'><span className='font-bold text-3xl'>${item.price}</span>/ {item.credits} credits</p> 
               <p className='text-gray-600 mb-4'>{item.desc}</p>
               <button className='bg-black text-white font-semibold
                w-auto px-6 py-2.5 items-center rounded-lg mt-6 
                hover:scale-105 shadow-2xl cursor-pointer 
                transition-all duration-700 text-center'>
                 {user ? 'Buy Now' : 'Get Started'} 
               </button>

              </div>
          ))}
        </div>
      
       
    </div>
  )
}

export default BuyCredit
