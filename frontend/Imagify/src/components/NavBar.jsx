import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { Link ,useNavigate} from 'react-router-dom'
import { AppContext } from '../context/Appcontext'
function NavBar() {
    const { state,actions}=useContext(AppContext)
    const navigate=useNavigate();
  return (
    <div className='flex justify-between items-center '>
        <Link to='/'>
      <img src={assets.logo} alt='' className='w-30 sm:w-32 lg:w-40 md:w-30 h-20'/>
      </Link>
       <div>
          {state.user?
          <div className='flex gap-6 sm:gap-3 items-center'>
             <button
              onClick={()=>navigate('/buycredit')} className='flex gap-2 items-center bg-blue-100 text-black
              px-2 sm:px-6 py-1 sm:*:py-2 rounded-full hover:scale-105 shadow-2xl cursor-pointer transition-all duration-700'>
                <img className='w-6' src={assets.credit_star}/>
                <p className='text-sm sm:text-sm font-medium
                text-gray-600 '>Credit Left:50</p>
                </button>
                <p className='text-gray-600 max-sm:hidden pl-4'> Hi, User</p>
                <div className='relative group'>
                    <img className='w-10 rounded-full' src={assets.profile_icon}/>
                    <div className='absolute hidden group-hover:block
                    top-0 right-0 z-10 text-black rounded pt-12'>
                         <ul className='list-none m-0 p-2 bg-amber-50
                         rounded shadow-lg '>
                            <li className='py-1 px-2 cursor-pointer pr-10
                            '>logout</li>
                         </ul>
                    </div>
                    </div>
          </div>
          :<div className='flex gap-6 items-center'>
              
              <p className='text-black font-semibold text-[20px] cursor-pointer'
                onClick={()=>navigate('/buycredit')}> pricing</p>
              <button className='cursor-pointer rounded-lg bg-blue-500 text-white font-semibold px-5 m-2 shadow-2xl'
              onClick={()=>actions.setShowLogin(true)} >Login</button>
            </div>}
       </div>
    </div>
    
  )
}

export default NavBar
