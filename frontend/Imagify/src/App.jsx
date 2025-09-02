import { useContext, useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Result from './pages/Result'
import BuyCredit from './pages/BuyCredit'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom' 
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Login from './components/Login'
import { AppContext } from './context/Appcontext'
function App() {
  const {state}=useContext(AppContext)
    return (
    <>
      <div className='px-4 sm:10 md:px-14 lg:px-30 min-h-screen 
      bg-gradient-to-b from-[#98bab7] to-[#bbd4d4] text-white'>
        <NavBar />
        {state.showLogin && <Login/>}
        <Routes>
          
        
          < Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />}/>
          <Route path="/buycredit" element={<BuyCredit />}/>
          </Routes>
          <Footer/>
      </div>
    </>
  )
}

export default App
