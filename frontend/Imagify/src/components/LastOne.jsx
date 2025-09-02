import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/Appcontext'
import { useNavigate } from 'react-router-dom'
function LastOne() {
    const {state,actions}=useContext(AppContext)
    const navigate=useNavigate()
    const onclickHander=()=>{
        console.log(state.user)
        if(state.user){
                console.log(state.user)
              navigate('/result');
        }else{
            console.log("user is not there");
              actions.setShowLogin(true);
            console.log("login set to true");
        }
    }
  return (
    <div>
        <div 
           
            className='flex flex-col
                  items-center p-10'>
            <h1 className='text-5xl md:text-5xl lg:text-6xl sm:text-3xl text-black
             font-bold text-center mt-10 mb-10'>See The Magic ,Try It Now</h1>
           <button
                onClick={onclickHander} 
             className='bg-black text-white font-semibold
              w-auto px-12 py-2.5 items-center rounded-lg mt-6
              hover:bg-white hover:text-black hover:scale-110 duration-700'>
                Generate Image
                <img src={assets.star_group} alt=''
                 className='w-6 inline-block ml-2'/>
                </button>

            </div>
    </div>
  )
}

export default LastOne
