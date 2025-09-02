import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { AppContext } from "../context/Appcontext";
import { useNavigate } from "react-router-dom";
function Header() {
  const {state,actions}=useContext(AppContext);
  const navigate=useNavigate();
  const onclickHander=()=>{
    if(state.user){
          navigate('/result');
    }
    else{
      actions.setShowLogin(true);
    }
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col justify-center items-center mt-10 gap-6"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-neutral-700 shadow-2xl bg-[#bbd4d4] 
      rounded-full inline-flex py-3 px-4 gap-3"
      >
        <p> Choose best prompt to generate Image </p>
        <img src={assets.star_icon} alt="" className="w-6" />
      </motion.div>

      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-3xl max-w-[300px] sm:text-5xl sm:max-w-[590px]
             mx-auto md:text-5xl  text-center text-gray-800"
        >
          Turn your text into
          <span className="text-blue-600">stunning images</span>
          with AI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-gray-600 text-center mx-auto mt-4
        max-w-[600px]"
        >
          Create high-quality images in seconds with Imagify's AI-powered image
          generator. Transform your ideas into stunning visuals effortlessly.
        </motion.p>

        <button
          
          className="bg-black text-white font-semibold
          w-auto px-12 py-2.5 items-center rounded-lg mt-6 
          hover:scale-105 shadow-2xl cursor-pointer 
          transition-all duration-700
          "
        
          onClick={onclickHander}>
          Generate Image
          <img
            src={assets.star_group}
            alt=""
            className="w-6 inline-block ml-2"
          />
        </button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex gap-2 sm:gap-6 justify-center mt-10 overflow-x-auto"
        >
          {Array(6)
            .fill("")
            .map((item, index) => (
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                src={
                  index % 2 === 0 ? assets.sample_img_1 : assets.sample_img_2
                }
                alt=""
                key={index}
                className="w-10 sm:w-20 md:w-30 lg:w-40 cursor-pointer"
              />
            ))}
        </motion.div>

        <p className="text-gray-700 text-center mt-6 text-sm">
          Generate image from Imagify
        </p>
      </div>
    </motion.div>
  );
}

export default Header;
